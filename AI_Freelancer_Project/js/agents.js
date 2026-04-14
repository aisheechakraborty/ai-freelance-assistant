/* ========================================
   AI Freelance Assistant — Agent Logic
   Skill Analyzer | Gig Finder | Proposal Writer | Content Generator
   ======================================== */

// ==========================================
// SKILL ANALYZER AGENT
// ==========================================
class SkillAnalyzerAgent {
  constructor() {
    this.name = 'Skill Analyzer Agent';
    this.skillDatabase = this._buildSkillDatabase();
  }

  analyze(userProfile) {
    const { interests, timePerDay, background, existingSkills, platform } = userProfile;
    const interestsLower = (interests || '').toLowerCase();
    const backgroundLower = (background || '').toLowerCase();
    const skillsLower = (existingSkills || '').toLowerCase();

    // Score each skill based on match
    const scored = [];

    for (const [key, skill] of Object.entries(this.skillDatabase)) {
      let score = 0;

      // Interest matching
      skill.matchKeywords.forEach(kw => {
        if (interestsLower.includes(kw)) score += 3;
        if (backgroundLower.includes(kw)) score += 2;
        if (skillsLower.includes(kw)) score += 4;
      });

      // Time feasibility
      if (timePerDay >= skill.minHoursPerDay) score += 2;
      if (timePerDay >= skill.idealHoursPerDay) score += 1;

      // Platform match
      if (platform) {
        const platLower = platform.toLowerCase();
        if (skill.platforms.some(p => platLower.includes(p))) score += 2;
      }

      // Beginner bonus
      if (skill.difficulty === 'beginner') score += 2;
      else if (skill.difficulty === 'easy-intermediate') score += 1;

      scored.push({ ...skill, key, score });
    }

    // Sort by score, take top 3
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map(s => ({
      name: s.name,
      icon: s.icon,
      description: s.description,
      timeToLearn: s.timeToLearn,
      earningPotential: s.earningPotential,
      difficulty: s.difficulty,
      whyGoodFit: this._generateWhyFit(s, userProfile),
      resources: s.resources
    }));
  }

  _generateWhyFit(skill, profile) {
    const reasons = [];
    const interestsLower = (profile.interests || '').toLowerCase();
    const backgroundLower = (profile.background || '').toLowerCase();

    skill.matchKeywords.forEach(kw => {
      if (interestsLower.includes(kw)) {
        reasons.push(`Matches your interest in ${kw}`);
      }
      if (backgroundLower.includes(kw)) {
        reasons.push(`Leverages your background in ${kw}`);
      }
    });

    if (profile.timePerDay >= skill.idealHoursPerDay) {
      reasons.push(`Your ${profile.timePerDay}hrs/day is ideal for this skill`);
    }

    if (reasons.length === 0) {
      reasons.push('High demand in the freelance market');
      reasons.push('Great for beginners with quick learning curve');
    }

    return reasons.slice(0, 2);
  }

  _buildSkillDatabase() {
    return {
      copywriting: {
        name: 'Copywriting & Content Writing',
        icon: '✍️',
        description: 'Write blog posts, website copy, product descriptions, and marketing content for businesses.',
        matchKeywords: ['writing', 'content', 'blog', 'article', 'creative', 'english', 'marketing', 'seo', 'copy', 'text', 'words', 'language', 'communication', 'journalism', 'literature'],
        minHoursPerDay: 1,
        idealHoursPerDay: 3,
        difficulty: 'beginner',
        timeToLearn: '1-2 weeks',
        earningPotential: '$10-50/article',
        platforms: ['fiverr', 'upwork', 'contently', 'medium'],
        resources: ['HubSpot Content Marketing Course (Free)', 'Grammarly for polishing', 'Hemingway Editor for clarity']
      },
      socialMedia: {
        name: 'Social Media Management',
        icon: '📱',
        description: 'Create posts, captions, and content calendars for brands on Instagram, Twitter, LinkedIn, and more.',
        matchKeywords: ['social media', 'instagram', 'twitter', 'facebook', 'marketing', 'content', 'creative', 'design', 'brand', 'digital', 'tiktok', 'linkedin', 'post', 'engagement'],
        minHoursPerDay: 1,
        idealHoursPerDay: 2,
        difficulty: 'beginner',
        timeToLearn: '1 week',
        earningPotential: '$200-800/month per client',
        platforms: ['fiverr', 'upwork', 'linkedin'],
        resources: ['Buffer Blog for strategy', 'Canva for designs', 'Later for scheduling']
      },
      graphicDesign: {
        name: 'Graphic Design (Canva/Figma)',
        icon: '🎨',
        description: 'Create logos, social media graphics, presentations, and marketing materials using beginner-friendly tools.',
        matchKeywords: ['design', 'graphic', 'creative', 'art', 'visual', 'logo', 'brand', 'canva', 'figma', 'photoshop', 'illustration', 'color', 'aesthetic', 'ui', 'ux'],
        minHoursPerDay: 2,
        idealHoursPerDay: 3,
        difficulty: 'easy-intermediate',
        timeToLearn: '2-3 weeks',
        earningPotential: '$15-100/design',
        platforms: ['fiverr', 'upwork', '99designs'],
        resources: ['Canva Design School (Free)', 'Figma tutorials on YouTube', 'Dribbble for inspiration']
      },
      videoEditing: {
        name: 'Video Editing',
        icon: '🎬',
        description: 'Edit YouTube videos, TikToks, Reels, and promotional videos for content creators and businesses.',
        matchKeywords: ['video', 'edit', 'youtube', 'tiktok', 'film', 'creative', 'media', 'content', 'production', 'camera', 'reels', 'shorts', 'animation', 'motion'],
        minHoursPerDay: 2,
        idealHoursPerDay: 4,
        difficulty: 'easy-intermediate',
        timeToLearn: '2-4 weeks',
        earningPotential: '$25-200/video',
        platforms: ['fiverr', 'upwork'],
        resources: ['DaVinci Resolve (Free editor)', 'CapCut for short-form', 'YouTube editing tutorials']
      },
      virtualAssistant: {
        name: 'Virtual Assistant',
        icon: '📋',
        description: 'Handle emails, scheduling, data entry, research, and admin tasks for busy entrepreneurs.',
        matchKeywords: ['admin', 'organize', 'manage', 'assistant', 'office', 'data', 'email', 'schedule', 'research', 'entry', 'support', 'customer', 'help'],
        minHoursPerDay: 2,
        idealHoursPerDay: 4,
        difficulty: 'beginner',
        timeToLearn: '1 week',
        earningPotential: '$8-25/hour',
        platforms: ['upwork', 'fiverr', 'belay'],
        resources: ['Google Workspace training', 'Notion/Trello for organization', 'Time Doctor for tracking']
      },
      webDev: {
        name: 'Basic Web Development',
        icon: '💻',
        description: 'Build simple websites, landing pages, and WordPress sites for small businesses.',
        matchKeywords: ['coding', 'web', 'programming', 'html', 'css', 'javascript', 'website', 'developer', 'tech', 'computer', 'software', 'wordpress', 'frontend', 'react'],
        minHoursPerDay: 3,
        idealHoursPerDay: 5,
        difficulty: 'easy-intermediate',
        timeToLearn: '3-6 weeks',
        earningPotential: '$100-1000/project',
        platforms: ['fiverr', 'upwork', 'toptal'],
        resources: ['freeCodeCamp (Free)', 'The Odin Project (Free)', 'WordPress.com tutorials']
      },
      dataEntry: {
        name: 'Data Entry & Research',
        icon: '📊',
        description: 'Input data into spreadsheets, perform web research, compile information, and create reports.',
        matchKeywords: ['data', 'research', 'spreadsheet', 'excel', 'organize', 'detail', 'entry', 'analysis', 'numbers', 'typing', 'google sheets', 'accurate'],
        minHoursPerDay: 1,
        idealHoursPerDay: 3,
        difficulty: 'beginner',
        timeToLearn: '3 days',
        earningPotential: '$5-15/hour',
        platforms: ['fiverr', 'upwork', 'clickworker'],
        resources: ['Google Sheets (Free)', 'Excel basics on YouTube', 'Typing.com for speed']
      },
      voiceover: {
        name: 'Voiceover & Audio',
        icon: '🎙️',
        description: 'Record narrations, podcast intros, audiobook chapters, and commercial voiceovers.',
        matchKeywords: ['voice', 'speak', 'audio', 'podcast', 'narration', 'acting', 'record', 'sound', 'music', 'radio', 'language', 'accent'],
        minHoursPerDay: 1,
        idealHoursPerDay: 2,
        difficulty: 'beginner',
        timeToLearn: '1-2 weeks',
        earningPotential: '$20-200/project',
        platforms: ['fiverr', 'voices.com', 'upwork'],
        resources: ['Audacity (Free recording)', 'Warm-up exercises on YouTube', 'Acoustic treatment guides']
      },
      seo: {
        name: 'SEO & Keyword Research',
        icon: '🔍',
        description: 'Help businesses rank higher on Google through keyword optimization, on-page SEO, and content strategy.',
        matchKeywords: ['seo', 'search', 'google', 'marketing', 'digital', 'keyword', 'ranking', 'traffic', 'analytics', 'website', 'content', 'optimization'],
        minHoursPerDay: 2,
        idealHoursPerDay: 3,
        difficulty: 'easy-intermediate',
        timeToLearn: '2-3 weeks',
        earningPotential: '$200-1000/month per client',
        platforms: ['fiverr', 'upwork'],
        resources: ['Google SEO Starter Guide (Free)', 'Ubersuggest (Free tool)', 'Moz Beginner SEO Guide']
      },
      translation: {
        name: 'Translation & Transcription',
        icon: '🌐',
        description: 'Translate documents between languages or transcribe audio/video recordings into text.',
        matchKeywords: ['language', 'translate', 'bilingual', 'spanish', 'french', 'hindi', 'chinese', 'japanese', 'german', 'transcribe', 'subtitle', 'caption'],
        minHoursPerDay: 1,
        idealHoursPerDay: 3,
        difficulty: 'beginner',
        timeToLearn: '1 week',
        earningPotential: '$0.05-0.15/word',
        platforms: ['fiverr', 'upwork', 'gengo', 'rev'],
        resources: ['DeepL for reference', 'Otter.ai for transcription', 'ProZ for translation community']
      },
      emailMarketing: {
        name: 'Email Marketing',
        icon: '📧',
        description: 'Write email sequences, newsletters, and cold outreach campaigns for businesses.',
        matchKeywords: ['email', 'marketing', 'newsletter', 'writing', 'sales', 'outreach', 'campaign', 'business', 'lead', 'conversion'],
        minHoursPerDay: 1,
        idealHoursPerDay: 2,
        difficulty: 'beginner',
        timeToLearn: '1-2 weeks',
        earningPotential: '$50-300/campaign',
        platforms: ['fiverr', 'upwork'],
        resources: ['Mailchimp Academy (Free)', 'Really Good Emails for inspiration', 'CopyHackers blog']
      },
      resumeWriting: {
        name: 'Resume & LinkedIn Optimization',
        icon: '📄',
        description: 'Write professional resumes, cover letters, and optimize LinkedIn profiles for job seekers.',
        matchKeywords: ['resume', 'career', 'job', 'linkedin', 'writing', 'professional', 'hr', 'hiring', 'cv', 'recruitment'],
        minHoursPerDay: 1,
        idealHoursPerDay: 2,
        difficulty: 'beginner',
        timeToLearn: '1 week',
        earningPotential: '$30-150/resume',
        platforms: ['fiverr', 'upwork', 'linkedin'],
        resources: ['Harvard Resume Guide (Free)', 'Novoresume templates', 'LinkedIn Learning']
      }
    };
  }
}


// ==========================================
// GIG FINDER AGENT
// ==========================================
class GigFinderAgent {
  constructor() {
    this.name = 'Gig Finder Agent';
    this.gigDatabase = this._buildGigDatabase();
  }

  findGigs(skills, platform, timePerDay) {
    const platformLower = (platform || 'fiverr').toLowerCase();
    const matchedGigs = [];

    skills.forEach(skill => {
      const skillLower = skill.name.toLowerCase();

      for (const [key, gig] of Object.entries(this.gigDatabase)) {
        const isSkillMatch = gig.relatedSkills.some(rs =>
          skillLower.includes(rs) || rs.includes(skillLower.split(' ')[0].toLowerCase())
        );

        if (isSkillMatch) {
          const platformMatch = gig.bestPlatforms.some(p => platformLower.includes(p));
          const timeOk = timePerDay >= gig.minTimePerDay;

          if (timeOk) {
            matchedGigs.push({
              ...gig,
              key,
              platformFit: platformMatch,
              relevanceScore: (isSkillMatch ? 3 : 0) + (platformMatch ? 2 : 0) + (timeOk ? 1 : 0)
            });
          }
        }
      }
    });

    // Deduplicate and sort
    const unique = [];
    const seen = new Set();
    matchedGigs.sort((a, b) => b.relevanceScore - a.relevanceScore);

    for (const gig of matchedGigs) {
      if (!seen.has(gig.key)) {
        seen.add(gig.key);
        unique.push(gig);
      }
    }

    return unique.slice(0, 3);
  }

  _buildGigDatabase() {
    return {
      blogWriting: {
        title: 'SEO Blog Post Writing',
        icon: '📝',
        description: 'Write 1000-2000 word SEO-optimized blog posts for businesses in any niche. High demand, repeatable work.',
        priceRange: '$25-100 per post',
        difficulty: 'Easy',
        demandLevel: 'Very High',
        bestPlatforms: ['fiverr', 'upwork', 'contently'],
        relatedSkills: ['copywriting', 'content writing', 'seo', 'email'],
        deliveryTime: '2-5 days',
        tips: [
          'Start with niches you know (health, tech, finance)',
          'Use Surfer SEO or Yoast for optimization',
          'Offer bulk discounts to get recurring clients',
          'Include 1 free revision to build trust'
        ],
        minTimePerDay: 1
      },
      socialMediaMgmt: {
        title: 'Social Media Content Creation',
        icon: '📱',
        description: 'Create and schedule 15-30 posts per month for brands on Instagram, LinkedIn, or Twitter/X.',
        priceRange: '$200-600/month per client',
        difficulty: 'Easy',
        demandLevel: 'Very High',
        bestPlatforms: ['fiverr', 'upwork', 'linkedin'],
        relatedSkills: ['social media', 'graphic design', 'copywriting', 'content'],
        deliveryTime: 'Monthly retainer',
        tips: [
          'Create a portfolio with mock brand accounts',
          'Offer 1 week free trial to land first client',
          'Use Canva for quick, professional designs',
          'Show analytics/results in your proposals'
        ],
        minTimePerDay: 1
      },
      logoDesign: {
        title: 'Logo & Brand Identity Design',
        icon: '🎨',
        description: 'Design modern logos and brand kits (logo, colors, fonts, business cards) for startups and small businesses.',
        priceRange: '$30-200 per logo',
        difficulty: 'Medium',
        demandLevel: 'High',
        bestPlatforms: ['fiverr', '99designs', 'upwork'],
        relatedSkills: ['graphic design', 'canva', 'figma', 'brand', 'art', 'visual'],
        deliveryTime: '3-7 days',
        tips: [
          'Create 3-5 logo concepts per order',
          'Include source files and brand guidelines',
          'Specialize in a style (minimalist, vintage, etc.)',
          'Build a portfolio on Dribbble or Behance'
        ],
        minTimePerDay: 2
      },
      youtubeEditing: {
        title: 'YouTube Video Editing',
        icon: '🎬',
        description: 'Edit YouTube videos with cuts, transitions, sound design, captions, and thumbnails for content creators.',
        priceRange: '$30-150 per video',
        difficulty: 'Medium',
        demandLevel: 'High',
        bestPlatforms: ['fiverr', 'upwork'],
        relatedSkills: ['video editing', 'video', 'film', 'motion', 'creative', 'media'],
        deliveryTime: '3-7 days',
        tips: [
          'Specialize in a niche (gaming, vlogs, tutorials)',
          'Learn trending editing styles from top YouTubers',
          'Offer thumbnail design as an upsell',
          'Create a showreel edit of 60 seconds'
        ],
        minTimePerDay: 2
      },
      vaServices: {
        title: 'Virtual Assistant Services',
        icon: '📋',
        description: 'Provide email management, calendar scheduling, research, and general admin support remotely.',
        priceRange: '$10-25/hour',
        difficulty: 'Easy',
        demandLevel: 'High',
        bestPlatforms: ['upwork', 'fiverr', 'belay'],
        relatedSkills: ['virtual assistant', 'admin', 'data', 'organize', 'manage', 'email', 'research'],
        deliveryTime: 'Ongoing',
        tips: [
          'Start with one service (email mgmt) and expand',
          'Get certified in Google Workspace',
          'Track time with Toggl or Clockify',
          'Communication is key — over-communicate delivery'
        ],
        minTimePerDay: 2
      },
      websiteBuilding: {
        title: 'WordPress / Landing Page Build',
        icon: '🌐',
        description: 'Build professional websites and landing pages using WordPress, Wix, or custom HTML/CSS for businesses.',
        priceRange: '$100-800 per website',
        difficulty: 'Medium',
        demandLevel: 'High',
        bestPlatforms: ['fiverr', 'upwork'],
        relatedSkills: ['web', 'wordpress', 'html', 'css', 'javascript', 'website', 'developer', 'coding', 'frontend'],
        deliveryTime: '5-14 days',
        tips: [
          'Start with WordPress — easiest to learn',
          'Offer hosting setup as an add-on',
          'Build 2-3 demo sites for your portfolio',
          'Use Elementor or Divi for drag-and-drop building'
        ],
        minTimePerDay: 3
      },
      dataEntryGig: {
        title: 'Data Entry & Web Research',
        icon: '📊',
        description: 'Enter data into spreadsheets, CRMs, or databases. Perform web research and data collection for businesses.',
        priceRange: '$8-20/hour',
        difficulty: 'Easy',
        demandLevel: 'High',
        bestPlatforms: ['upwork', 'fiverr', 'clickworker'],
        relatedSkills: ['data entry', 'research', 'spreadsheet', 'excel', 'admin', 'data', 'entry', 'typing'],
        deliveryTime: '1-3 days',
        tips: [
          'Highlight your typing speed and accuracy',
          'Learn advanced Excel/Google Sheets formulas',
          'Take skill tests on Upwork to boost credibility',
          'Offer fast turnaround as your USP'
        ],
        minTimePerDay: 1
      },
      voiceoverGig: {
        title: 'Voiceover & Narration',
        icon: '🎙️',
        description: 'Record professional voiceovers for commercials, explainer videos, audiobooks, and podcast intros.',
        priceRange: '$25-200 per project',
        difficulty: 'Easy-Medium',
        demandLevel: 'Medium-High',
        bestPlatforms: ['fiverr', 'voices.com', 'upwork'],
        relatedSkills: ['voiceover', 'voice', 'audio', 'podcast', 'narration', 'speak'],
        deliveryTime: '1-3 days',
        tips: [
          'Invest in a decent USB mic ($30-50)',
          'Record in a quiet, treated space',
          'Offer multiple takes and revisions',
          'Record a 30-second demo reel'
        ],
        minTimePerDay: 1
      },
      emailCampaign: {
        title: 'Email Newsletter Writing',
        icon: '📧',
        description: 'Write engaging email newsletters, welcome sequences, and promotional campaigns for businesses.',
        priceRange: '$30-150 per email sequence',
        difficulty: 'Easy',
        demandLevel: 'High',
        bestPlatforms: ['fiverr', 'upwork'],
        relatedSkills: ['email marketing', 'email', 'copywriting', 'marketing', 'newsletter', 'writing', 'content'],
        deliveryTime: '2-5 days',
        tips: [
          'Learn one platform deeply (Mailchimp or ConvertKit)',
          'Show open rate / click rate improvements',
          'Offer A/B testing as a premium feature',
          'Build a swipe file of great emails'
        ],
        minTimePerDay: 1
      },
      resumeService: {
        title: 'Professional Resume Writing',
        icon: '📄',
        description: 'Create ATS-optimized resumes, cover letters, and LinkedIn profiles for job seekers across industries.',
        priceRange: '$30-120 per resume',
        difficulty: 'Easy',
        demandLevel: 'Very High',
        bestPlatforms: ['fiverr', 'upwork', 'linkedin'],
        relatedSkills: ['resume', 'linkedin', 'career', 'writing', 'professional', 'cv', 'job'],
        deliveryTime: '2-4 days',
        tips: [
          'Study ATS (Applicant Tracking Systems)',
          'Use clean, professional templates',
          'Offer industry-specific resume packages',
          'Include a LinkedIn optimization add-on'
        ],
        minTimePerDay: 1
      },
      translationGig: {
        title: 'Translation & Subtitle Services',
        icon: '🌍',
        description: 'Translate documents, websites, or subtitles. High demand for English ↔ Spanish, Chinese, Hindi, French.',
        priceRange: '$0.05-0.15 per word',
        difficulty: 'Easy',
        demandLevel: 'High',
        bestPlatforms: ['fiverr', 'upwork', 'gengo', 'rev'],
        relatedSkills: ['translation', 'language', 'transcription', 'subtitle', 'bilingual'],
        deliveryTime: '1-5 days',
        tips: [
          'Specialize in a domain (legal, medical, tech)',
          'Use CAT tools like SDL Trados or MemoQ',
          'Offer proofreading as a bundle',
          'Take Upwork language proficiency tests'
        ],
        minTimePerDay: 1
      },
      instagramCaptions: {
        title: 'Instagram Caption & Hashtag Writing',
        icon: '✨',
        description: 'Craft engaging captions and hashtag strategies for Instagram influencers and brands.',
        priceRange: '$5-25 per caption set',
        difficulty: 'Easy',
        demandLevel: 'Very High',
        bestPlatforms: ['fiverr', 'upwork'],
        relatedSkills: ['social media', 'instagram', 'copywriting', 'content', 'creative', 'marketing'],
        deliveryTime: '1-2 days',
        tips: [
          'Study viral captions in your target niche',
          'Include 20-30 researched hashtags per post',
          'Offer weekly/monthly caption packages',
          'Use a hook → story → CTA formula'
        ],
        minTimePerDay: 1
      }
    };
  }
}


// ==========================================
// PROPOSAL WRITER AGENT
// ==========================================
class ProposalWriterAgent {
  constructor() {
    this.name = 'Proposal Writer Agent';
    this.templates = this._buildTemplates();
  }

  generateProposal(gig, userProfile, selectedSkill) {
    const { interests, background, existingSkills, platform } = userProfile;
    const userName = 'a dedicated freelancer';
    const platformName = platform || 'your platform';

    // Pick template based on gig type
    const template = this._getTemplate(gig);

    // Personalize
    let proposal = template;

    // Replace placeholders
    proposal = proposal
      .replace(/\{GIG_TITLE\}/g, gig.title)
      .replace(/\{PLATFORM\}/g, platformName)
      .replace(/\{SKILL\}/g, selectedSkill?.name || gig.title)
      .replace(/\{INTERESTS\}/g, interests || 'this field')
      .replace(/\{BACKGROUND\}/g, background || 'various projects')
      .replace(/\{DELIVERY_TIME\}/g, gig.deliveryTime || '3-5 days')
      .replace(/\{PRICE_RANGE\}/g, gig.priceRange || 'competitive rates');

    return {
      subject: `Professional ${gig.title} Services — Let's Grow Your Business`,
      body: proposal,
      platform: platformName,
      tips: [
        'Personalize the first line with specific details about the client\'s business',
        'Attach a relevant sample from your portfolio',
        'Keep follow-up messages short and professional',
        `Respond to client messages within 2 hours on ${platformName}`
      ]
    };
  }

  _getTemplate(gig) {
    const gigLower = gig.title.toLowerCase();

    if (gigLower.includes('blog') || gigLower.includes('writing') || gigLower.includes('content') || gigLower.includes('seo')) {
      return this.templates.writing;
    } else if (gigLower.includes('social') || gigLower.includes('instagram') || gigLower.includes('caption')) {
      return this.templates.socialMedia;
    } else if (gigLower.includes('design') || gigLower.includes('logo') || gigLower.includes('brand')) {
      return this.templates.design;
    } else if (gigLower.includes('video') || gigLower.includes('edit')) {
      return this.templates.video;
    } else if (gigLower.includes('website') || gigLower.includes('wordpress') || gigLower.includes('web')) {
      return this.templates.webDev;
    } else if (gigLower.includes('virtual') || gigLower.includes('assistant') || gigLower.includes('data')) {
      return this.templates.va;
    } else if (gigLower.includes('email') || gigLower.includes('newsletter')) {
      return this.templates.email;
    } else if (gigLower.includes('resume') || gigLower.includes('linkedin') || gigLower.includes('cv')) {
      return this.templates.resume;
    } else if (gigLower.includes('voice') || gigLower.includes('narration') || gigLower.includes('audio')) {
      return this.templates.voiceover;
    } else if (gigLower.includes('translat') || gigLower.includes('subtitle')) {
      return this.templates.translation;
    }

    return this.templates.general;
  }

  _buildTemplates() {
    return {
      writing: `Hi there! 👋

I noticed your project for {GIG_TITLE}, and I'd love to help bring your content vision to life.

**What I bring to the table:**
• SEO-optimized content that ranks on Google and drives organic traffic
• Well-researched, engaging writing tailored to your brand voice
• Quick turnaround with {DELIVERY_TIME} delivery
• Free revisions until you're 100% satisfied

**My approach:**
1. Research your niche and target audience
2. Draft keyword-rich content with proper formatting
3. Include meta descriptions, headers, and internal linking suggestions
4. Deliver polished, ready-to-publish content

I'm passionate about {INTERESTS} and have experience with {BACKGROUND}, which helps me create authentic, knowledgeable content.

I'd be happy to start with a sample paragraph at no cost so you can see my writing quality before committing.

Let's chat about your content needs — I'm confident I can help your business grow through great content! 🚀

Looking forward to your response.`,

      socialMedia: `Hi! 👋

I'm excited about your {GIG_TITLE} project. Growing a brand on social media is what I do best.

**Here's what I'll deliver:**
• Engaging, on-brand captions that drive likes, comments, and shares
• Strategic hashtag research for maximum reach
• Content calendar with posting schedule recommendations
• Consistent brand voice across all platforms

**My process:**
1. Study your brand, audience, and competitors
2. Create a content strategy aligned with your goals
3. Deliver scroll-stopping captions with CTAs
4. Provide hashtag sets optimized for your niche

I stay updated on the latest trends in {INTERESTS}, so your content will always feel fresh and relevant.

I'd love to start with a free trial batch of 3 sample captions for your brand so you can see the quality firsthand.

Let me help you build an engaged community — message me to get started! ✨`,

      design: `Hello! 👋

Your {GIG_TITLE} project caught my eye, and I'd love to bring your brand vision to life through stunning design.

**What you'll get:**
• Clean, modern designs that make your brand stand out
• Multiple concepts to choose from (3-5 options)
• All source files (PNG, SVG, PDF) for future use
• Unlimited revisions until you love it

**My design process:**
1. Discuss your brand values, target audience, and preferences
2. Research your industry for design trends and competitors
3. Create multiple concepts with different approaches
4. Refine your chosen concept to perfection

With my background in {INTERESTS}, I create designs that not only look beautiful but also communicate your brand message effectively.

Let me show you what I can do — I'm happy to create a quick concept at no charge.

Ready to make your brand unforgettable? 🎨`,

      video: `Hey there! 👋

I saw your {GIG_TITLE} project and I'm ready to take your content to the next level.

**What I deliver:**
• Professional editing with smooth transitions and pacing
• Color grading for a polished, cinematic look
• Sound design and music selection
• Captions/subtitles (optional)
• Thumbnail design (bonus!)

**My workflow:**
1. Review your raw footage and discuss your vision
2. Create a first cut within {DELIVERY_TIME}
3. Refine with your feedback (2 free revisions)
4. Export in optimized format for your platform

I'm passionate about {INTERESTS} and understand what makes viewers click, watch, and subscribe.

Let me do a sample 60-second edit from your footage — you'll see exactly what I can do before committing.

Let's make your videos stand out! 🎬`,

      webDev: `Hi! 👋

I'm interested in your {GIG_TITLE} project. I build clean, fast, and mobile-responsive websites that convert visitors into customers.

**What's included:**
• Professional, modern website design
• Mobile-responsive layout (looks great on all devices)
• SEO optimization for better Google ranking
• Fast loading speed optimization
• Contact forms and essential integrations

**My approach:**
1. Discuss your business goals and target audience
2. Create a wireframe/mockup for your approval
3. Build and test across devices and browsers
4. Launch and provide handoff documentation

I have experience with {BACKGROUND} and understand what makes a website effective for businesses.

I'd be happy to share my portfolio and discuss your specific needs in detail.

Let's build something amazing for your business! 🌐`,

      va: `Hello! 👋

I saw your {GIG_TITLE} posting and I'm the organized, detail-oriented professional you're looking for.

**Services I provide:**
• Email management and inbox organization
• Calendar scheduling and meeting coordination
• Data entry and spreadsheet management
• Web research and report compilation
• General administrative support

**Why work with me:**
1. Fast response times (within 2 hours during business hours)
2. Proficient in Google Workspace, Microsoft Office, and project tools
3. Strong attention to detail and accuracy
4. Proactive problem-solving approach

I'm passionate about helping busy professionals reclaim their time. With my background in {BACKGROUND}, I bring both efficiency and business understanding to every task.

Let me handle the details so you can focus on growing your business! 📋`,

      email: `Hi there! 👋

Your {GIG_TITLE} project is right in my wheelhouse. I write emails that people actually open, read, and click.

**What I deliver:**
• Compelling subject lines with high open rates
• Engaging email copy with clear CTAs
• Welcome sequences, newsletters, or promotional campaigns
• Mobile-optimized formatting

**My approach:**
1. Understand your audience and goals
2. Craft emails using proven copywriting frameworks
3. Include A/B testing suggestions for subject lines
4. Deliver ready-to-send content in your preferred format

I stay current with {INTERESTS} trends, ensuring your emails feel relevant and timely.

Let me write a free sample email to show you what I can do — no strings attached.

Let's boost your email engagement! 📧`,

      resume: `Hello! 👋

I noticed your {GIG_TITLE} project, and I'd love to help you land your dream job.

**What's included:**
• ATS-optimized resume that passes applicant tracking systems
• Professional, clean formatting
• Achievement-focused bullet points with quantified results
• Tailored keywords for your target industry
• Cover letter (optional add-on)

**My process:**
1. Review your current resume and career goals
2. Research your target role and industry requirements
3. Rewrite with powerful action verbs and metrics
4. Format for both ATS and human readability

With my knowledge of {INTERESTS}, I understand what hiring managers look for in your field.

Your resume is your first impression — let's make it count! 📄`,

      voiceover: `Hey! 👋

I'm excited about your {GIG_TITLE} project. I deliver professional, broadcast-quality voiceovers that bring your content to life.

**What you get:**
• Crystal-clear audio recorded in a treated space
• Natural, engaging delivery in your preferred style
• Multiple takes for you to choose from
• Fast turnaround within {DELIVERY_TIME}
• Commercial use rights included

**My specialties:**
1. Explainer videos and tutorials
2. Commercial and promotional content
3. Podcast intros and outros
4. Audiobook narration

I'm passionate about {INTERESTS} and bring genuine enthusiasm to every recording.

I'd love to record a free 30-second sample in your script so you can hear the quality firsthand.

Let's make your project sound amazing! 🎙️`,

      translation: `Hello! 👋

I saw your {GIG_TITLE} project and I'm confident I can deliver accurate, natural-sounding translations.

**What I offer:**
• Professional translation that reads naturally (not machine-translated)
• Cultural adaptation for your target audience
• Consistent terminology throughout the document
• Proofreading included in every delivery
• {DELIVERY_TIME} turnaround

**My approach:**
1. Review the source material for context and tone
2. Translate with attention to cultural nuances
3. Proofread and quality-check the final output
4. Deliver in your preferred file format

With my background in {BACKGROUND}, I ensure technical accuracy alongside linguistic quality.

Let me do a free 200-word sample translation so you can evaluate the quality.

Ready to reach a global audience! 🌍`,

      general: `Hi there! 👋

I came across your {GIG_TITLE} project, and I'm confident I can deliver exactly what you need.

**Why choose me:**
• Committed to quality and on-time delivery
• Clear communication throughout the project
• {DELIVERY_TIME} turnaround with free revisions
• 100% satisfaction guarantee

**My approach:**
1. Understand your requirements in detail
2. Deliver a first draft quickly for your review
3. Refine based on your feedback
4. Ensure the final product exceeds expectations

I'm passionate about {INTERESTS} and bring genuine enthusiasm and expertise to every project.

Let me know how I can help — I'd love to discuss your project in more detail!

Looking forward to working together 🚀`
    };
  }
}


// ==========================================
// CONTENT GENERATOR AGENT
// ==========================================
class ContentGeneratorAgent {
  constructor() {
    this.name = 'Content Generator Agent';
    this.contentTemplates = this._buildContentTemplates();
  }

  generate(gig, userProfile) {
    const gigLower = gig.title.toLowerCase();
    const niche = userProfile.interests || 'business';

    let contentType, content;

    if (gigLower.includes('blog') || gigLower.includes('writing') || gigLower.includes('seo') || gigLower.includes('content')) {
      contentType = 'Blog Post Intro';
      content = this._generateBlogContent(niche);
    } else if (gigLower.includes('instagram') || gigLower.includes('caption') || gigLower.includes('social')) {
      contentType = 'Instagram Captions';
      content = this._generateInstagramContent(niche);
    } else if (gigLower.includes('email') || gigLower.includes('newsletter')) {
      contentType = 'Email Newsletter';
      content = this._generateEmailContent(niche);
    } else if (gigLower.includes('resume') || gigLower.includes('cv') || gigLower.includes('linkedin')) {
      contentType = 'Resume Summary';
      content = this._generateResumeContent(niche);
    } else if (gigLower.includes('video') || gigLower.includes('script') || gigLower.includes('youtube')) {
      contentType = 'Video Script';
      content = this._generateVideoScript(niche);
    } else if (gigLower.includes('design') || gigLower.includes('logo') || gigLower.includes('brand')) {
      contentType = 'Brand Brief';
      content = this._generateBrandBrief(niche);
    } else if (gigLower.includes('voice') || gigLower.includes('narration')) {
      contentType = 'Voiceover Script';
      content = this._generateVoiceoverScript(niche);
    } else if (gigLower.includes('translat') || gigLower.includes('subtitle')) {
      contentType = 'Translation Sample';
      content = this._generateTranslationSample(niche);
    } else if (gigLower.includes('data') || gigLower.includes('research') || gigLower.includes('virtual')) {
      contentType = 'Research Report';
      content = this._generateResearchSample(niche);
    } else if (gigLower.includes('website') || gigLower.includes('wordpress') || gigLower.includes('web') || gigLower.includes('landing')) {
      contentType = 'Website Copy';
      content = this._generateWebsiteCopy(niche);
    } else {
      contentType = 'General Portfolio Piece';
      content = this._generateBlogContent(niche);
    }

    return {
      type: contentType,
      content: content,
      usage: `Add this to your portfolio to showcase your ${gig.title} skills. Clients love seeing real examples.`
    };
  }

  _generateBlogContent(niche) {
    const niches = {
      default: {
        title: '7 Proven Strategies to Boost Your Online Presence in 2026',
        body: `In today's digital landscape, having a strong online presence isn't optional — it's essential. Whether you're a solopreneur, startup, or established business, the way you show up online directly impacts your bottom line.

Here are 7 strategies that actually work:

**1. Optimize Your Website for Mobile**
Over 68% of web traffic now comes from mobile devices. If your site isn't mobile-responsive, you're literally turning away customers at the door.

**2. Create Value-First Content**
Stop selling. Start helping. The businesses that win online are the ones providing genuine value through blog posts, videos, and resources that solve real problems.

**3. Leverage Social Proof**
Display testimonials, case studies, and client logos prominently. 92% of consumers read reviews before making a purchase decision.

**4. Master One Social Media Platform**
Don't try to be everywhere. Pick the platform where your audience spends the most time and dominate it.

**5. Invest in SEO (It's a Long Game)**
Organic search drives 53% of all website traffic. Focus on creating helpful content around the keywords your customers actually search for.

*[Continue reading for strategies 6-7...]*

---
*Word count: ~1,200 words when completed | Reading time: 5 minutes*
*Includes: Meta description, H2/H3 headers, internal linking suggestions*`
      },
      tech: {
        title: '5 AI Tools Every Small Business Should Be Using in 2026',
        body: `Artificial intelligence isn't just for tech giants anymore. In 2026, AI tools have become accessible, affordable, and incredibly powerful for businesses of every size.

Here are the 5 AI tools that are giving small businesses an unfair advantage:

**1. ChatGPT / Claude for Content Creation**
From drafting emails to brainstorming marketing ideas, AI writing assistants save the average business owner 10+ hours per week on content creation alone.

**2. Canva Magic Studio for Design**
AI-powered design tools let you create professional graphics, presentations, and social media posts in minutes — no design skills required.

**3. Jasper for Marketing Copy**
This specialized AI writes high-converting ad copy, landing pages, and email sequences using proven marketing frameworks.

**4. Otter.ai for Meeting Notes**
Never take notes again. AI transcribes and summarizes your meetings, extracting action items and key decisions automatically.

**5. Zapier AI for Automation**
Connect your business tools and let AI handle repetitive tasks like data entry, email follow-ups, and customer onboarding.

*[Article continues with implementation guides for each tool...]*

---
*Word count: ~1,500 words when completed | Reading time: 6 minutes*
*Includes: Tool comparison table, pricing breakdown, getting-started checklist*`
      }
    };

    const nicheLower = niche.toLowerCase();
    if (nicheLower.includes('tech') || nicheLower.includes('ai') || nicheLower.includes('software') || nicheLower.includes('coding')) {
      return niches.tech;
    }
    return niches.default;
  }

  _generateInstagramContent(niche) {
    return {
      title: 'Instagram Caption Set (5 Captions)',
      body: `**Caption 1 — Motivational Monday**
🚀 The difference between where you are and where you want to be? Action.

Stop overthinking. Stop waiting for the "perfect moment."

The perfect moment is right now.

Here's what nobody tells you about success:
→ It starts messy
→ It feels uncomfortable
→ It requires showing up when you don't feel like it

But guess what? Every single person you admire started exactly where you are.

Your move 👇 Drop a 🔥 if you're taking action this week.

#MondayMotivation #EntrepreneurMindset #GrowthMentor #BusinessGoals #HustleSmart #OnlineBusiness #FreelancerLife #MotivationDaily

---

**Caption 2 — Value/Tip Post**
📌 SAVE THIS — You'll thank me later.

5 free tools that replaced my $500/month software stack:

1️⃣ Canva → Design (bye Photoshop)
2️⃣ Notion → Project management
3️⃣ Buffer → Social scheduling
4️⃣ Grammarly → Error-free writing
5️⃣ Loom → Quick video walkthroughs

Total cost: $0
Time saved: 15+ hours/week

Which one are you trying first? 👇

#FreelanceTools #ProductivityHacks #WorkSmarter #DigitalTools #FreelancerTips #SmallBusinessTools #SolopreneurLife

---

**Caption 3 — Behind the Scenes**
A peek at my workspace where the magic happens ✨

People see the finished product.
They don't see:
• The 14 tabs open for research
• The 3 cups of coffee ☕
• The 5 drafts before the final version
• The late nights perfecting details

This is what dedication looks like IRL.

What does YOUR workspace look like? Show me! 👇📸

#BehindTheScenes #CreativeLife #FreelancerWorkspace #DayInTheLife #ContentCreator

---

**Caption 4 — Engagement/Question**
Unpopular opinion: Starting as a freelancer is EASIER than getting a 9-5 job in 2026. 

Think about it:
✅ No resume filtering
✅ No 5 rounds of interviews
✅ No relocation required
✅ Start earning within a week
✅ YOU set your rates

Agree or disagree? Let's debate 👇

#FreelancingDebate #GigEconomy #RemoteWork #FreelanceVsJob #DigitalNomad

---

**Caption 5 — Social Proof / Results**
From $0 to my first $500 freelancing month. Here's how 👇

Week 1: Set up profiles on Fiverr + Upwork
Week 2: Sent 20 proposals (got 3 responses)
Week 3: Landed 2 clients, delivered on time
Week 4: Got 5⭐ reviews → new orders started flowing

The secret? I didn't wait to be "ready."
I started before I felt qualified.

Your first dollar online changes everything 💰

#FreelanceJourney #FirstFreelanceClient #MakeMoney #SideHustle #FreelanceSuccess`
    };
  }

  _generateEmailContent(niche) {
    return {
      title: 'Welcome Email Sequence (3 emails)',
      body: `**EMAIL 1 — Welcome Email**
Subject: Welcome aboard! Here's what happens next 🎉

Hi [First Name],

Welcome to [Brand Name]! We're thrilled to have you.

You made a great decision, and I want to make sure you get the most out of your experience with us.

Here's what you can expect:
📧 Weekly tips and insights every Tuesday
🎁 Exclusive resources you won't find anywhere else
🔥 Early access to new products and special offers

To get started, here's our most popular resource:
👉 [Link to free resource/guide]

If you have any questions, just hit reply — I read every email personally.

Talk soon,
[Your Name]

P.S. Follow us on Instagram [@handle] for daily tips!

---

**EMAIL 2 — Value Email (Day 3)**
Subject: The #1 mistake [audience] make (and how to avoid it)

Hi [First Name],

I've worked with hundreds of [target audience], and I see the same mistake over and over:

**They try to do everything at once.**

Instead, here's what actually works:
1. Pick ONE goal for this month
2. Break it into weekly milestones
3. Focus on progress, not perfection
4. Celebrate small wins along the way

That's it. Simple? Yes. Effective? Absolutely.

Here's a quick exercise: Reply to this email with your ONE goal for this month. I'll send you a personalized tip to help you achieve it.

To your success,
[Your Name]

---

**EMAIL 3 — Soft Pitch (Day 7)**
Subject: I made something for you 👀

Hi [First Name],

Over the past week, I've shared some of our best tips and strategies.

Now I want to help you take it to the next level.

Introducing [Product/Service Name]:
✅ [Key benefit 1]
✅ [Key benefit 2]
✅ [Key benefit 3]

🎉 **Special welcome offer:** Get [X]% off with code WELCOME

[CTA Button: Claim Your Discount →]

This offer expires in 48 hours, so don't wait!

No pressure at all — these weekly emails will keep coming either way. 😊

[Your Name]`
    };
  }

  _generateResumeContent(niche) {
    return {
      title: 'Professional Resume Template',
      body: `**SARAH JOHNSON**
📧 sarah.johnson@email.com | 📱 (555) 123-4567
🔗 linkedin.com/in/sarahjohnson | 📍 Remote

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**PROFESSIONAL SUMMARY**
Results-driven marketing professional with 3+ years of experience driving brand growth through data-informed content strategies. Skilled in SEO, social media management, and email marketing. Increased organic traffic by 150% and grew social media following by 10K+ for previous clients.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**EXPERIENCE**

**Digital Marketing Specialist** | ABC Marketing Agency
*Jan 2024 – Present*
• Managed social media accounts for 5 clients, increasing average engagement by 85%
• Created SEO-optimized blog content that drove 12,000+ monthly organic visitors
• Designed and executed email campaigns with 35% open rate (industry avg: 21%)
• Reduced client ad spend by 25% while maintaining conversion rates

**Content Writer** | Freelance
*Jun 2023 – Dec 2023*
• Delivered 100+ blog posts across tech, finance, and lifestyle niches
• Maintained 5-star rating on Fiverr with 98% on-time delivery
• Built recurring client base generating $2,500/month in revenue

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**SKILLS**
Content Strategy | SEO & Keyword Research | Social Media Management
Email Marketing | Google Analytics | Canva & Adobe Suite
Copywriting | WordPress | Project Management

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**EDUCATION**
Bachelor of Arts in Communications | State University | 2023

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*ATS-optimized format | Clean, professional layout*
*Customizable for any industry and experience level*`
    };
  }

  _generateVideoScript(niche) {
    return {
      title: 'YouTube Video Script — "How to Start Freelancing"',
      body: `**VIDEO TITLE:** How I Made My First $1,000 Freelancing (Step-by-Step)
**DURATION:** 8-10 minutes
**THUMBNAIL TEXT:** "$0 → $1,000 | FREELANCING"

---

**[HOOK — 0:00-0:30]**
"What if I told you that you could start earning money online this week — with zero investment, no degree required, and working from your couch?"

(pause)

"That's exactly what I did, and in this video, I'm going to show you the exact steps I took to go from zero to my first $1,000 as a freelancer."

"Stay till the end because I'm going to share the one mistake that almost made me quit — and what I did instead."

---

**[INTRO — 0:30-1:30]**
"Hey everyone, welcome back to the channel! If you're new here, I make videos about freelancing, making money online, and building a life on your own terms."

"Before we jump in, drop a comment below telling me: what skill do YOU want to freelance with? I'll reply to as many as I can."

"Alright, let's get into it."

---

**[SECTION 1: Choose Your Skill — 1:30-3:00]**
"Step one: Pick a skill. And here's the thing — you don't need to be an expert."

"The best beginner freelancing skills are:"
- "Content writing"
- "Social media management"  
- "Graphic design with Canva"
- "Virtual assistant work"
- "Data entry"

"Pick ONE. Not three, not five. ONE skill to start with."

(B-roll of each skill being demonstrated)

---

**[SECTION 2: Set Up Your Profile — 3:00-5:00]**
"Step two: Create your profile on Fiverr or Upwork."

"Here's exactly what to include..."
(Screen recording walkthrough)

---

**[SECTION 3: Land Your First Client — 5:00-7:00]**
"Step three: The proposal strategy that actually works..."

---

**[CTA + OUTRO — 7:00-8:00]**
"If this was helpful, smash that like button and subscribe for more freelancing tips every week."

"I'll see you in the next one. Go get that first client! ✌️"

---
*Notes: Include captions, background music, jump cuts for pacing*`
    };
  }

  _generateBrandBrief(niche) {
    return {
      title: 'Brand Identity Brief — Sample',
      body: `**BRAND IDENTITY BRIEF**
━━━━━━━━━━━━━━━━━━━━━━━━

**Client:** GreenLeaf Co. (Eco-friendly product startup)
**Project:** Complete Brand Identity Package

━━━━━━━━━━━━━━━━━━━━━━━━

**BRAND OVERVIEW**
GreenLeaf Co. is a sustainable lifestyle brand selling eco-friendly household products. Target audience: environmentally conscious millennials and Gen Z (ages 22-38).

**BRAND VALUES**
🌿 Sustainability · 💚 Transparency · 🌍 Community · ✨ Simplicity

**LOGO CONCEPT**
• Style: Modern minimalist with organic elements
• Icon: Stylized leaf integrated with letter "G"
• Typography: Clean sans-serif (Outfit or Plus Jakarta Sans)
• Orientation: Horizontal lockup + standalone icon

**COLOR PALETTE**
• Primary: #2D6A4F (Forest Green) — Trust, nature
• Secondary: #95D5B2 (Mint) — Fresh, clean
• Accent: #F4A261 (Warm Amber) — Energy, warmth
• Neutral: #F8F9FA (Cloud White) — Space, purity
• Dark: #1B4332 (Deep Forest) — Premium, depth

**TYPOGRAPHY**
• Headlines: Plus Jakarta Sans (Bold)
• Body: Inter (Regular/Medium)
• Accent: JetBrains Mono (for data/stats)

**BRAND VOICE**
Friendly, knowledgeable, optimistic. Speaks like a trusted friend who happens to know a lot about sustainability.

**DELIVERABLES**
✅ Primary logo + variations (dark/light/icon-only)
✅ Color palette with hex/RGB codes
✅ Typography guide
✅ Business card design
✅ Social media profile templates
✅ Brand guidelines PDF (8 pages)

---
*This is a sample brief demonstrating the level of detail and professionalism you'd bring to client projects.*`
    };
  }

  _generateVoiceoverScript(niche) {
    return {
      title: 'Voiceover Demo Script — 30 Second Commercial',
      body: `**SCRIPT 1 — Professional / Corporate**
(Tone: Warm, confident, trustworthy)

"In a world full of noise... clarity wins.

At [Brand Name], we don't just build products — we build solutions that transform the way you work.

Faster. Smarter. Better.

Join over 10,000 businesses who've already made the switch.

[Brand Name]. Your success, simplified."

*Duration: 25 seconds | Style: Corporate explainer*

---

**SCRIPT 2 — Casual / Friendly**
(Tone: Upbeat, relatable, energetic)

"Hey, you! Yeah, you — staring at your screen wondering what's for dinner.

What if I told you fresh, chef-quality meals could show up at your door in 30 minutes?

No cooking. No cleanup. No regrets.

Try [Brand Name] today and get your first order free. Because you deserve a break. 🍕"

*Duration: 22 seconds | Style: Brand commercial / App promo*

---

**SCRIPT 3 — Storytelling / Emotional**
(Tone: Gentle, inspiring, cinematic)

"She started with just a laptop and a dream.

No office. No team. No investors.

Just passion... and the courage to begin.

Today, her small idea powers businesses in 47 countries.

Every great story starts with one brave step.

What's yours?"

*Duration: 28 seconds | Style: Brand story / Inspirational*

---
*Each script demonstrates range and versatility — essential for a voiceover portfolio.*`
    };
  }

  _generateTranslationSample(niche) {
    return {
      title: 'Translation Sample — English to Spanish',
      body: `**ORIGINAL (English):**

"Welcome to our platform! We're delighted to have you join our growing community of creative professionals. Our mission is to connect talented freelancers with businesses that value quality, reliability, and innovation. Whether you're a writer, designer, developer, or marketer — there's a place for you here. Let's build something amazing together."

---

**TRANSLATED (Spanish):**

"¡Bienvenido a nuestra plataforma! Estamos encantados de que te unas a nuestra creciente comunidad de profesionales creativos. Nuestra misión es conectar a freelancers talentosos con empresas que valoran la calidad, la confiabilidad y la innovación. Ya seas escritor, diseñador, desarrollador o especialista en marketing, aquí hay un lugar para ti. Construyamos algo increíble juntos."

---

**TRANSLATOR'S NOTES:**
• "Delighted" → "Encantados" (more natural than "deleitados" in this context)
• "Growing community" → "Creciente comunidad" (adjective placement follows Spanish convention)
• "There's a place for you here" → "Aquí hay un lugar para ti" (uses informal "tú" for brand voice consistency)
• Cultural note: Used "¡" opening exclamation mark per Spanish punctuation rules

---
*This sample demonstrates natural fluency, cultural awareness, and attention to detail — exactly what clients look for in a professional translator.*`
    };
  }

  _generateResearchSample(niche) {
    return {
      title: 'Research Report Sample — Competitor Analysis',
      body: `**COMPETITOR ANALYSIS REPORT**
**Client:** [Client Name] | **Industry:** E-commerce / Retail
**Prepared by:** [Your Name] | **Date:** April 2026

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**EXECUTIVE SUMMARY**
Analysis of 3 primary competitors in the sustainable fashion e-commerce space. Key findings indicate opportunities in pricing strategy, social media presence, and customer retention programs.

**COMPETITORS ANALYZED**
| Metric | Competitor A | Competitor B | Competitor C |
|--------|-------------|-------------|-------------|
| Monthly Traffic | 150K | 85K | 220K |
| Social Followers | 45K (IG) | 12K (IG) | 89K (IG) |
| Price Range | $25-80 | $40-120 | $15-60 |
| Avg Rating | 4.2/5 | 4.7/5 | 3.9/5 |
| Shipping | Free $50+ | Free all | $5.99 flat |

**KEY FINDINGS**
1. **Pricing Gap:** No competitor offers a mid-range loyalty program
2. **Content Opportunity:** Competitor B's blog drives 35% of their organic traffic
3. **Social Media:** TikTok is underutilized by all three competitors
4. **Customer Pain Point:** All three have complaints about slow shipping (3-7 days)

**RECOMMENDATIONS**
→ Launch a tiered loyalty program to differentiate
→ Invest in SEO-driven blog content (estimated +40% organic traffic)
→ Start TikTok content series (first-mover advantage)
→ Offer 2-day shipping option as premium feature

---
*10 pages when fully expanded | Includes data sources and methodology*
*This demonstrates thoroughness, analytical thinking, and actionable insights.*`
    };
  }

  _generateWebsiteCopy(niche) {
    return {
      title: 'Landing Page Copy — SaaS Product',
      body: `**HERO SECTION**
━━━━━━━━━━━━━━
Headline: "Stop Losing Customers. Start Converting."
Subheadline: "The all-in-one platform that turns your website visitors into paying customers — automatically."
CTA Button: "Start Free Trial →"
Trust Badge: "Trusted by 5,000+ businesses | No credit card required"

---

**PROBLEM SECTION**
━━━━━━━━━━━━━━
"Sound familiar?"

❌ Your website gets traffic but nobody buys
❌ You're spending hours on follow-up emails
❌ Your competitors are growing faster
❌ You don't know which marketing channels actually work

"You're not alone. 73% of businesses struggle with converting visitors into customers."

---

**SOLUTION SECTION**
━━━━━━━━━━━━━━
"Meet [ProductName] — Your Growth Engine"

🎯 **Smart Lead Capture** — Pop-ups that convert without annoying visitors
📧 **Automated Follow-ups** — Nurture leads while you sleep
📊 **Real Analytics** — Know exactly what's working (and what's not)
🔗 **One-Click Integrations** — Works with tools you already use

---

**SOCIAL PROOF SECTION**
━━━━━━━━━━━━━━
⭐⭐⭐⭐⭐
"We increased our conversion rate by 340% in just 3 months. This tool pays for itself 10x over."
— Alex Chen, Founder of TechScale

---

**CTA SECTION**
━━━━━━━━━━━━━━
"Ready to grow? Join 5,000+ businesses already using [ProductName]."
[Start Free Trial →]
"14-day free trial · No credit card · Cancel anytime"

---
*Conversion-optimized copy using AIDA framework (Attention → Interest → Desire → Action)*
*Ready to implement in any website builder*`
    };
  }

  _buildContentTemplates() {
    return {};
  }
}
