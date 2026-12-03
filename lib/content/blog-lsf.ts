import type { SeedPost } from "./blog";

const figure = (file: string, alt: string, caption: string) =>
  `<figure><img src="/images/blog/${file}" alt="${alt}" width="1600" height="900"><figcaption>${caption}</figcaption></figure>`;

const images = [
  {
    file: "lsf-architecture.webp",
    alt: "Diagram: users submit jobs to the LSF management host, which dispatches them to server hosts and receives load information back",
    caption: "How the parts of an LSF cluster work together.",
  },
  {
    file: "lsf-job-states.webp",
    alt: "Diagram: an LSF job moves from PEND to RUN and ends as DONE or EXIT, with PSUSP, USUSP and SSUSP as suspended states",
    caption: "The states a job can pass through.",
  },
  {
    file: "lsf-fairshare.webp",
    alt: "Diagram: shares of 3, 2 and 1 give three busy groups about 50, 33 and 17 percent of the cluster",
    caption: "Shares of 3, 2 and 1 while all three groups have jobs waiting.",
  },
  {
    file: "lsf-backfill.webp",
    alt: "Diagram: two short jobs run on idle hosts before a large job that needs all four hosts starts",
    caption: "Backfill: short jobs use hosts that would otherwise sit idle until the large job starts.",
  },
];
const [architecture, states, fairshare, backfill] = images.map((i) => figure(i.file, i.alt, i.caption));

/** IBM Spectrum LSF guide. Commands and settings follow IBM's LSF 10.1 documentation (linked at the end). */
export const lsfPost: SeedPost = {
  slug: "ibm-spectrum-lsf-guide",
  title: "IBM Spectrum LSF Explained: Architecture, Installation and Job Scheduling",
  excerpt:
    "A practical guide to IBM Spectrum LSF: what it does, how its daemons work together, how to install a cluster on Linux, how to submit and monitor jobs, and how queues share servers fairly.",
  category: "cloud-devops",
  tags: ["IBM Spectrum LSF", "HPC", "Job Scheduling", "Linux"],
  publishedAt: "2026-12-03T06:00:00.000Z",
  coverAlt: "Illustration: a cluster of servers running scheduled jobs",
  images,
  bn: {
    title: "IBM Spectrum LSF সহজ ভাষায়: আর্কিটেকচার, ইনস্টলেশন ও জব শিডিউলিং",
    excerpt:
      "IBM Spectrum LSF নিয়ে একটি বাস্তব গাইড: এটি কী করে, এর ডেমনগুলো কীভাবে একসাথে কাজ করে, লিনাক্সে কীভাবে ক্লাস্টার ইনস্টল করবেন, কীভাবে জব সাবমিট ও মনিটর করবেন এবং কিউ কীভাবে সার্ভার ন্যায্যভাবে ভাগ করে।",
  },
  content: `
<p>Imagine an engineering team with twenty powerful servers and fifty people who need them. Without a scheduler, everyone logs in to a favourite machine. A few servers are overloaded, others sit idle, and one heavy simulation can slow down everybody else's work.</p>
<p><strong>IBM Spectrum LSF</strong> (Load Sharing Facility) solves this problem. Users describe what a job needs, such as CPU cores, memory, a GPU or a time limit. LSF then decides where and when the job runs. It is used for high-performance computing (HPC), including chip design, engineering simulation and research.</p>
<p>This guide covers how LSF works, how to install it on Linux, and the commands that users and administrators need most. It is based on LSF 10.1.</p>

<h2>Key terms</h2>
<table>
<thead><tr><th>Term</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Cluster</td><td>A group of servers that LSF manages together.</td></tr>
<tr><td>Management host</td><td>The server that accepts jobs and makes scheduling decisions. Older documents call it the master host.</td></tr>
<tr><td>Server host</td><td>A server that runs jobs.</td></tr>
<tr><td>Job</td><td>A command or script submitted to LSF.</td></tr>
<tr><td>Queue</td><td>A waiting line for jobs, with its own priority, limits and rules.</td></tr>
<tr><td>Job slot</td><td>A unit of capacity on a host. LSF uses slots to decide how many tasks a host can run.</td></tr>
</tbody>
</table>

<h2>How LSF works</h2>
${architecture}
<p>LSF is a set of background services, called daemons, that run on the hosts:</p>
<table>
<thead><tr><th>Daemon</th><th>Runs on</th><th>What it does</th></tr></thead>
<tbody>
<tr><td><code>mbatchd</code></td><td>Management host</td><td>Accepts jobs, keeps them in queues and dispatches them.</td></tr>
<tr><td><code>mbschd</code></td><td>Management host</td><td>Decides which job runs where.</td></tr>
<tr><td><code>sbatchd</code></td><td>Every server host</td><td>Starts jobs on its host and reports their status.</td></tr>
<tr><td><code>lim</code></td><td>Every server host</td><td>Collects load and configuration information.</td></tr>
<tr><td><code>res</code></td><td>Every server host</td><td>Handles requests to run tasks remotely.</td></tr>
<tr><td><code>pim</code></td><td>Every server host</td><td>Measures the CPU and memory that job processes use.</td></tr>
</tbody>
</table>
<p>If the management host fails, another host from the configured list can take over. This only works if that host can read the same LSF configuration and working files, which is why they are normally kept on reliable shared storage.</p>

<h2>The life of a job</h2>
${states}
<ul>
<li><strong>PEND</strong>: waiting in a queue.</li>
<li><strong>RUN</strong>: running on a host.</li>
<li><strong>DONE</strong>: finished successfully, with exit code 0.</li>
<li><strong>EXIT</strong>: ended with an error, or was killed.</li>
<li><strong>PSUSP</strong>: suspended by its owner or an administrator while it was still waiting.</li>
<li><strong>USUSP</strong>: suspended by its owner or an administrator after it started.</li>
<li><strong>SSUSP</strong>: suspended by LSF after it started, for example because the host was overloaded.</li>
</ul>

<h2>Installing LSF on Linux</h2>
<p>LSF is commercial software. You need the installer, the package for your platform and an entitlement file from IBM. IBM has also offered a free Community Edition with limits on cluster size, so check IBM's current terms before you plan around it.</p>

<h3>1. Prepare the hosts</h3>
<ul>
<li>Make sure every host can resolve the names of all the others.</li>
<li>Keep the clocks in sync with NTP or chrony.</li>
<li>Use the same user accounts and user IDs on every host.</li>
<li>Mount a shared directory, such as NFS, at the same path on every host.</li>
<li>Create an administrator account, for example <code>lsfadmin</code>. The primary administrator cannot be root.</li>
<li>Allow LSF traffic between the hosts, but never expose LSF ports to the internet.</li>
</ul>

<h3>2. Edit install.config</h3>
<p>Extract the installer and set these values in <code>install.config</code>. Do not put spaces around the equals sign. The names and paths here are examples:</p>
<pre><code>LSF_TOP="/shared/lsf"
LSF_ADMINS="lsfadmin"
LSF_CLUSTER_NAME="cluster1"
LSF_MASTER_LIST="mgmt01 mgmt02"
LSF_ADD_SERVERS="node01 node02 node03"
LSF_TARDIR="/shared/lsf_packages"
LSF_ENTITLEMENT_FILE="/shared/lsf_packages/lsf.entitlement"</code></pre>
<p>The first name in <code>LSF_MASTER_LIST</code> becomes the management host. The others can take over if it fails.</p>

<h3>3. Install and start the cluster</h3>
<p>Run the installer as root:</p>
<pre><code>./lsfinstall -f install.config</code></pre>
<p>Then run this as root on every LSF host, so the daemons start when the server boots:</p>
<pre><code>cd /shared/lsf/10.1/install
./hostsetup --top="/shared/lsf" --boot="y"</code></pre>
<p>Finally, load the LSF environment and start the daemons on all hosts:</p>
<pre><code>. /shared/lsf/conf/profile.lsf
lsfstartup</code></pre>
<p><code>lsfstartup</code> needs remote access to the other hosts. To make it use SSH, set <code>LSF_RSH=ssh</code> in <code>lsf.conf</code>.</p>

<h3>4. Check that it works</h3>
<pre><code>lsid            # LSF version, cluster name and management host
lshosts         # hosts and their hardware
bhosts          # which hosts can accept jobs
bsub sleep 60   # submit a test job
bjobs           # see its status</code></pre>

<h2>Submitting jobs</h2>
<p>Jobs are submitted with <code>bsub</code>. For anything you run more than once, put the options in a script:</p>
<pre><code>#!/bin/bash
#BSUB -J simulation
#BSUB -q normal
#BSUB -n 8
#BSUB -R "span[hosts=1] rusage[mem=4GB]"
#BSUB -W 2:00
#BSUB -o simulation.%J.out
#BSUB -e simulation.%J.err

./run_simulation</code></pre>
<p>Submit it with the <code>&lt;</code> sign, so that LSF reads the <code>#BSUB</code> lines:</p>
<pre><code>bsub &lt; simulation.sh</code></pre>
<table>
<thead><tr><th>Option</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>-J</code></td><td>Job name.</td></tr>
<tr><td><code>-q</code></td><td>Queue to use.</td></tr>
<tr><td><code>-n 8</code></td><td>Number of tasks, which normally means eight job slots.</td></tr>
<tr><td><code>span[hosts=1]</code></td><td>Keep all the tasks on one host.</td></tr>
<tr><td><code>rusage[mem=4GB]</code></td><td>Reserve memory for the job.</td></tr>
<tr><td><code>-W 2:00</code></td><td>Time limit of two hours.</td></tr>
<tr><td><code>-o</code>, <code>-e</code></td><td>Files for output and errors. <code>%J</code> becomes the job ID.</td></tr>
</tbody>
</table>
<p><strong>Watch the memory value.</strong> Depending on how your cluster is configured, <code>rusage[mem]</code> can count once per host or once for every task. Eight tasks with 4 GB each would reserve 32 GB. Ask your administrator which rule applies.</p>

<h3>Useful patterns</h3>
<p><strong>Job array:</strong> run the same test 500 times with different inputs, with at most 50 running at once.</p>
<pre><code>bsub -J "regress[1-500]%50" -o "regress.%J.%I.out" './run_test $LSB_JOBINDEX'</code></pre>
<p><strong>Dependency:</strong> start the tests only after the build succeeds.</p>
<pre><code>bsub -J build ./build.sh
bsub -w 'done("build")' ./test.sh</code></pre>
<p><strong>GPU job:</strong></p>
<pre><code>bsub -gpu "num=1" python train.py</code></pre>
<p><strong>Interactive shell on a server host:</strong></p>
<pre><code>bsub -Is bash</code></pre>

<h2>Monitoring and controlling jobs</h2>
<table>
<thead><tr><th>Command</th><th>Use it to</th></tr></thead>
<tbody>
<tr><td><code>bjobs</code></td><td>List your unfinished jobs. Add <code>-u all</code> to see everyone's.</td></tr>
<tr><td><code>bjobs -l JOBID</code></td><td>See full details of one job.</td></tr>
<tr><td><code>bjobs -p</code></td><td>See why jobs are still waiting.</td></tr>
<tr><td><code>bpeek JOBID</code></td><td>Read the output of a running job.</td></tr>
<tr><td><code>bhist -l JOBID</code></td><td>See the history of a job.</td></tr>
<tr><td><code>bacct</code></td><td>See statistics for finished jobs.</td></tr>
<tr><td><code>bstop</code>, <code>bresume</code></td><td>Suspend a job, then continue it.</td></tr>
<tr><td><code>bkill JOBID</code></td><td>Stop a job for good.</td></tr>
<tr><td><code>bqueues</code>, <code>bhosts</code>, <code>lsload</code></td><td>Check queues, hosts and current load.</td></tr>
</tbody>
</table>

<h2>Queues and scheduling policies</h2>
<p>Queues are where LSF follows your business priorities. They are defined in the file <code>lsb.queues</code>:</p>
<pre><code>Begin Queue
QUEUE_NAME  = normal
PRIORITY    = 30
FAIRSHARE   = USER_SHARES[[design, 3] [verification, 2] [default, 1]]
RUNLIMIT    = 4:00 24:00
DESCRIPTION = Everyday jobs
End Queue

Begin Queue
QUEUE_NAME  = urgent
PRIORITY    = 60
PREEMPTION  = PREEMPTIVE[normal]
DESCRIPTION = Deadline work
End Queue</code></pre>
<p>In this example, <code>design</code> and <code>verification</code> are user groups that must already exist. The two run limits are the default (4 hours) and the maximum (24 hours). Check the file for mistakes, then apply it:</p>
<pre><code>badmin ckconfig
badmin reconfig</code></pre>

<h3>Fairshare</h3>
${fairshare}
<p>With simple first-come, first-served scheduling, one person can submit a thousand jobs and block everyone else. Fairshare gives each user or group a share of the cluster. Those who have recently used less than their share move ahead. If only one group has work, it can use the free capacity, so servers are not left idle.</p>

<h3>Preemption</h3>
<p>Jobs in a preemptive queue can take slots from running jobs in a lower-priority queue. By default the lower-priority job is suspended and continues later. A suspended job can still hold memory and software licences, so test this policy before relying on it.</p>

<h3>Backfill</h3>
${backfill}
<p>A large job may have to wait until enough hosts are free. Backfill lets short jobs run in that gap, as long as they will finish before the large job is due to start. LSF can only plan this when jobs have run limits, so encourage users to set a realistic <code>-W</code> value.</p>

<h2>Solving common problems</h2>
<table>
<thead><tr><th>Problem</th><th>Where to look</th></tr></thead>
<tbody>
<tr><td>A job stays in PEND</td><td>Run <code>bjobs -l JOBID</code> and read the pending reason. Often the job asks for more memory or cores than any host has free.</td></tr>
<tr><td>A job ends with <code>TERM_MEMLIMIT</code></td><td>It used more memory than its limit. Check actual use with <code>bjobs -l</code>, then request more.</td></tr>
<tr><td>A job ends with <code>TERM_RUNLIMIT</code></td><td>It reached its time limit. Increase <code>-W</code> or use a queue for longer jobs.</td></tr>
<tr><td>A host accepts no jobs</td><td>Run <code>bhosts -l HOST</code>. The host may be full, closed by an administrator or unreachable.</td></tr>
<tr><td>Commands cannot contact LSF</td><td>Check that <code>profile.lsf</code> is loaded and the daemons are running, then check host names and the firewall.</td></tr>
</tbody>
</table>

<h2>Good habits for administrators</h2>
<ul>
<li>Start with two or three queues. Add more only when there is a clear need.</li>
<li>Set default run limits and memory limits, so one faulty job cannot take over a host.</li>
<li>Close a host with <code>badmin hclose</code> before maintenance, let its jobs finish, and reopen it with <code>badmin hopen</code>.</li>
<li>Back up the LSF configuration directory and record every change.</li>
<li>Compare requested and used resources regularly. Jobs that request far more than they use keep other people waiting.</li>
</ul>

<h2>Do you need LSF?</h2>
<p>LSF makes sense when many people share many servers, when jobs run for hours, or when expensive software licences must be used well. For one or two servers, <code>cron</code> or a simple job queue is usually enough. If you need a cluster scheduler without licence costs, also compare Slurm, a widely used open-source alternative.</p>
<p>Planning a Linux cluster, or trying to get more from the servers you already have? <a href="/contact">Book a free consultation</a> and tell us about your workload.</p>

<h2>Sources and further reading</h2>
<ul>
<li><a href="https://www.ibm.com/docs/en/spectrum-lsf/10.1.0?topic=started-quick-reference">IBM Spectrum LSF quick reference</a></li>
<li><a href="https://www.ibm.com/docs/SSWRJV_10.1.0/lsf_users_guide/daemons_about.html">LSF daemons</a></li>
<li><a href="https://www.ibm.com/docs/en/spectrum-lsf/10.1.0?topic=linux-installconfig">install.config reference</a></li>
<li><a href="https://www.ibm.com/docs/en/spectrum-lsf/10.1.0?topic=bsub-options">bsub options</a></li>
<li><a href="https://www.ibm.com/docs/en/spectrum-lsf/10.1.0?topic=files-lsbqueues">lsb.queues reference</a></li>
</ul>
<p><em>IBM and IBM Spectrum LSF are trademarks of International Business Machines Corporation. This is an independent guide and is not endorsed by IBM.</em></p>
`,
};
