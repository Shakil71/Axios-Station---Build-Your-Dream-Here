/**
 * "What I do" texts for the team profile pages, by member slug. Each entry explains one of the
 * member's listed skills in plain words: [title, description]. Seeded once; edited in Admin → Team.
 */
type Pair = [title: string, description: string];

export const teamResponsibilities: Record<string, { en: Pair[]; bn: Pair[] }> = {
  "md-tariquzzaman-tanib": {
    en: [
      ["Oracle Systems", "Planning, installing and maintaining the Oracle systems that important business applications depend on."],
      ["AWS Cloud Infrastructure", "Designing and deploying servers, storage and networks on AWS."],
      ["Oracle Solaris", "Running and supporting Oracle Solaris servers in company environments."],
      ["KVM Virtualisation", "Running several virtual servers on one physical machine, so hardware is used efficiently."],
      ["Cloud Architecture", "Deciding how a system should be hosted so it can grow with the business."],
      ["Enterprise Systems", "Keeping a company's large, connected systems working together."],
    ],
    bn: [
      ["ওরাকল সিস্টেম", "ব্যবসার গুরুত্বপূর্ণ অ্যাপ্লিকেশন যেসব ওরাকল সিস্টেমের ওপর চলে, সেগুলোর পরিকল্পনা, ইনস্টল ও রক্ষণাবেক্ষণ।"],
      ["AWS ক্লাউড ইনফ্রাস্ট্রাকচার", "AWS-এ সার্ভার, স্টোরেজ ও নেটওয়ার্ক ডিজাইন ও চালু করা।"],
      ["ওরাকল সোলারিস", "প্রতিষ্ঠানের ওরাকল সোলারিস সার্ভার পরিচালনা ও সাপোর্ট।"],
      ["KVM ভার্চুয়ালাইজেশন", "একটি ফিজিক্যাল মেশিনে একাধিক ভার্চুয়াল সার্ভার চালানো, যাতে হার্ডওয়্যারের পূর্ণ ব্যবহার হয়।"],
      ["ক্লাউড আর্কিটেকচার", "ব্যবসার সাথে সিস্টেমও যেন বড় হতে পারে, সেভাবে হোস্টিংয়ের পরিকল্পনা করা।"],
      ["এন্টারপ্রাইজ সিস্টেম", "প্রতিষ্ঠানের বড় ও পরস্পর-সংযুক্ত সিস্টেমগুলোকে একসাথে সচল রাখা।"],
    ],
  },
  "md-sabbir-ahmed": {
    en: [
      ["Software Development", "Planning and building software around the way a business works."],
      ["App Development", "Turning an idea into an app that customers or staff can use."],
      ["Project Planning", "Breaking a project into clear steps, so everyone knows what is being built and when."],
      ["Cloud Security", "Protecting software and data that are hosted in the cloud."],
    ],
    bn: [
      ["সফটওয়্যার ডেভেলপমেন্ট", "ব্যবসার কাজের ধরন অনুযায়ী সফটওয়্যার পরিকল্পনা ও তৈরি।"],
      ["অ্যাপ ডেভেলপমেন্ট", "একটি আইডিয়াকে গ্রাহক বা কর্মীদের ব্যবহারের উপযোগী অ্যাপে রূপ দেওয়া।"],
      ["প্রজেক্ট পরিকল্পনা", "প্রজেক্টকে পরিষ্কার ধাপে ভাগ করা, যাতে কী তৈরি হচ্ছে এবং কখন হবে তা সবাই জানেন।"],
      ["ক্লাউড নিরাপত্তা", "ক্লাউডে থাকা সফটওয়্যার ও ডেটা সুরক্ষিত রাখা।"],
    ],
  },
  "muhammad-tahamid-zoayed": {
    en: [
      ["AI Engineering", "Designing AI-powered tools for practical business tasks."],
      ["Business Analysis", "Studying how a business works today and finding where technology can help."],
      ["Requirements Analysis", "Turning business needs into a clear list of what the software must do."],
      ["Process Automation", "Replacing repetitive manual steps with automated workflows."],
    ],
    bn: [
      ["এআই ইঞ্জিনিয়ারিং", "ব্যবসার বাস্তব কাজের জন্য এআই-চালিত টুল ডিজাইন করা।"],
      ["বিজনেস অ্যানালাইসিস", "ব্যবসা এখন কীভাবে চলে তা বিশ্লেষণ করে প্রযুক্তি কোথায় সাহায্য করতে পারে তা খুঁজে বের করা।"],
      ["চাহিদা বিশ্লেষণ", "ব্যবসার প্রয়োজনকে সফটওয়্যারে কী কী থাকতে হবে তার পরিষ্কার তালিকায় রূপ দেওয়া।"],
      ["প্রসেস অটোমেশন", "বারবার হাতে করতে হয় এমন কাজ স্বয়ংক্রিয় করা।"],
    ],
  },
  "md-al-amin-shakil": {
    en: [
      ["System Security", "Finding and closing weak points in servers and business systems."],
      ["IT Infrastructure", "Setting up and maintaining the servers and IT systems that daily work depends on."],
      ["Network Security", "Protecting office and server networks from unauthorised access."],
      ["Server Hardening", "Removing services a server does not need and tightening its settings, so it is harder to attack."],
      ["Access Control", "Making sure each person can reach only the systems and data they need."],
    ],
    bn: [
      ["সিস্টেম নিরাপত্তা", "সার্ভার ও ব্যবসায়িক সিস্টেমের দুর্বল জায়গা খুঁজে বের করে বন্ধ করা।"],
      ["আইটি ইনফ্রাস্ট্রাকচার", "প্রতিদিনের কাজ যেসব সার্ভার ও আইটি সিস্টেমের ওপর চলে, সেগুলো সেটআপ ও রক্ষণাবেক্ষণ।"],
      ["নেটওয়ার্ক নিরাপত্তা", "অননুমোদিত প্রবেশ থেকে অফিস ও সার্ভার নেটওয়ার্ক সুরক্ষিত রাখা।"],
      ["সার্ভার হার্ডেনিং", "সার্ভারের অপ্রয়োজনীয় সার্ভিস বন্ধ করা ও সেটিংস আরও কড়া করা, যাতে আক্রমণ করা কঠিন হয়।"],
      ["অ্যাক্সেস কন্ট্রোল", "প্রত্যেকে যেন শুধু নিজের প্রয়োজনীয় সিস্টেম ও ডেটা ব্যবহার করতে পারেন তা নিশ্চিত করা।"],
    ],
  },
  "amit-mojumdar": {
    en: [
      ["Software Testing", "Checking that features work as expected before they reach customers."],
      ["Quality Assurance", "Looking after quality throughout a project, not only at the end."],
      ["Test Planning", "Deciding what to test, and in which order, before each release."],
      ["Bug Tracking", "Recording each problem and following it until it is fixed."],
    ],
    bn: [
      ["সফটওয়্যার টেস্টিং", "গ্রাহকের কাছে পৌঁছানোর আগে ফিচারগুলো ঠিকমতো কাজ করছে কি না তা যাচাই করা।"],
      ["কোয়ালিটি অ্যাসুরেন্স", "শুধু শেষে নয়, পুরো প্রজেক্ট জুড়ে মান বজায় রাখা।"],
      ["টেস্ট পরিকল্পনা", "প্রতিটি রিলিজের আগে কী কী এবং কোন ক্রমে টেস্ট হবে তা ঠিক করা।"],
      ["বাগ ট্র্যাকিং", "প্রতিটি সমস্যা নথিভুক্ত করা এবং সমাধান না হওয়া পর্যন্ত অনুসরণ করা।"],
    ],
  },
  "golam-rabbani": {
    en: [
      ["Sales Funnel Strategy", "Planning each step from a person first seeing a business to becoming its customer."],
      ["Meta (Facebook & Instagram) Ads", "Setting up and managing paid campaigns on Facebook and Instagram."],
      ["Google Ads", "Showing a business to people who are already searching for what it sells."],
      ["SEO & Local SEO", "Helping a website appear in Google search and in local results."],
      ["Social Media Marketing", "Planning posts and campaigns that keep a business in touch with its audience."],
      ["Content Marketing", "Creating useful content that answers customers' questions."],
      ["Conversion Optimisation", "Improving offers and landing pages so more visitors get in touch or buy."],
      ["Email & WhatsApp Marketing", "Following up with interested people by email and WhatsApp."],
      ["Analytics & Reporting", "Measuring each campaign, so it is clear what the marketing budget achieves."],
    ],
    bn: [
      ["সেলস ফানেল কৌশল", "কেউ প্রথমবার ব্যবসাটি দেখা থেকে গ্রাহক হওয়া পর্যন্ত প্রতিটি ধাপের পরিকল্পনা।"],
      ["মেটা (ফেসবুক ও ইনস্টাগ্রাম) অ্যাড", "ফেসবুক ও ইনস্টাগ্রামে পেইড ক্যাম্পেইন সেটআপ ও পরিচালনা।"],
      ["গুগল অ্যাড", "আপনার পণ্য বা সেবা যাঁরা গুগলে খুঁজছেন, তাঁদের সামনে ব্যবসাকে তুলে ধরা।"],
      ["এসইও ও লোকাল এসইও", "গুগল সার্চ ও স্থানীয় ফলাফলে ওয়েবসাইটকে দৃশ্যমান করতে সাহায্য করা।"],
      ["সোশ্যাল মিডিয়া মার্কেটিং", "অডিয়েন্সের সাথে ব্যবসার যোগাযোগ ধরে রাখতে পোস্ট ও ক্যাম্পেইনের পরিকল্পনা।"],
      ["কনটেন্ট মার্কেটিং", "গ্রাহকের প্রশ্নের উত্তর দেয় এমন কাজের কনটেন্ট তৈরি।"],
      ["কনভার্সন অপ্টিমাইজেশন", "অফার ও ল্যান্ডিং পেজ উন্নত করা, যাতে আরও বেশি ভিজিটর যোগাযোগ করেন বা কেনেন।"],
      ["ইমেইল ও হোয়াটসঅ্যাপ মার্কেটিং", "আগ্রহীদের সাথে ইমেইল ও হোয়াটসঅ্যাপে ফলো-আপ করা।"],
      ["অ্যানালিটিক্স ও রিপোর্টিং", "প্রতিটি ক্যাম্পেইন মাপা, যাতে মার্কেটিং বাজেট থেকে কী ফল আসছে তা স্পষ্ট থাকে।"],
    ],
  },
};
