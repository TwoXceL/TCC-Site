export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  excerpt: string;
  date: string;
  publishDate?: string; // YYYY-MM-DD release schedule date
  readTime: string;
  featured?: boolean;
  status?: 'published' | 'staged';
  body: string[];
}

export const blogPosts: BlogPost[] = [
  // --- Scheduled Articles Provided by Client ---

  // August 2027
  {
    slug: 'hidden-hr-compliance-risks-alberta-employers',
    category: 'HR Advisory',
    title: "Everything Is Fine Until It Isn't: The Hidden Risks of Informal HR Practices",
    seoTitle: 'Hidden HR Compliance Risks for Alberta Employers',
    metaDescription: 'Discover how informal HR practices, verbal agreements and inadequate documentation can expose Alberta employers to unnecessary financial and legal risk.',
    excerpt: "Handshake agreements, verbal commitments and informal people practices often work beautifully until a working relationship deteriorates. Unfortunately, that's when many Alberta employers discover just how exposed their businesses are.",
    date: 'August 2027',
    publishDate: '2027-08-01',
    readTime: '4 min read',
    status: 'published',
    body: [
      "Everything is good while it's good.",
      "It's a sentiment that applies as much to our professional relationships as it does to our personal ones. When there's mutual trust, everyone is getting along and the business is doing well, formal agreements and supporting documentation can seem somewhat unnecessary. You've known your subcontractor for years. Your employees are like family. Everyone understands the arrangement, and you've never had an issue.",
      "Until you do.",
      "A working relationship deteriorates, an employee is terminated, someone gets injured on a job site or there's a disagreement over compensation. Suddenly, what was once a mutually agreeable arrangement becomes a potentially significant financial liability. And unfortunately, the time to protect yourself was well before things went sideways.",
      "One of the things I appreciate about working with small and medium-sized businesses is the genuine sense of loyalty and connection that often exists within them. However, that familiarity can sometimes contribute to a degree of complacency when it comes to sound business practices.",
      "There's nothing inherently wrong with having flexible arrangements, accommodating individual circumstances or extending a degree of trust to the people you work with. The problem arises when those arrangements aren't appropriately documented, when they don't align with legislative requirements or when nobody has considered the implications should the relationship change. Having a formal agreement in place isn't an indication that you don't trust someone. It's an indication that you've taken the time to establish a shared understanding of the arrangement and protect the interests of everyone involved.",
      "In working with Alberta employers, particularly within the construction and trades industries, there are several areas worth paying particular attention to:",
      "Employment agreements: Do you have current, properly executed employment agreements that accurately reflect the terms and conditions of employment? Or are you relying on an offer letter from seven years ago that bears little resemblance to the current working arrangement?",
      "Independent contractors: Calling someone a subcontractor doesn't necessarily make them one. The nature of the actual working relationship matters considerably more than the title on the agreement. Misclassification can expose your business to significant financial obligations.",
      "WCB coverage and insurance: Are you verifying that your subcontractors have appropriate coverage, obtaining WCB clearance letters where applicable and maintaining the necessary documentation? Or are you simply assuming they've taken care of it?",
      "Overtime and banked hours: Are your practices compliant with Alberta employment standards? Do you have the appropriate written agreements in place? Paying someone a salary doesn't automatically exempt them from overtime entitlements, and an informal agreement to bank hours isn't sufficient.",
      "Performance and conduct: Are you documenting meaningful conversations regarding performance, expectations and workplace conduct? If a working relationship ends, will you have a reasonable record of the concerns, expectations and support that preceded that decision?",
      "None of these questions are particularly complicated. But the consequences of not asking them can be.",
      "I encounter employers who have genuinely good intentions and who, in many respects, go above and beyond for their people. They're accommodating, generous and willing to make exceptions to support individual circumstances. But being a good employer and being a compliant employer aren't necessarily the same thing.",
      "You can have an employee who is perfectly happy with an arrangement that doesn't meet minimum employment standards. You can have a longstanding relationship with a subcontractor who doesn't have appropriate coverage. You can have a perfectly reasonable basis for terminating an employee without having the documentation necessary to substantiate it. The fact that everyone was agreeable at the time doesn't necessarily protect you when circumstances change.",
      "At The Conscious Collective, one of the things we help employers do is identify where their existing people practices may be creating unintended risk. That doesn't mean we need to overhaul everything you're doing, introduce unnecessary bureaucracy or fundamentally change how you operate. In many cases, it's about ensuring that the practices you already have in place are supported by appropriate agreements, documentation and processes.",
      "In other cases, it's about identifying where an arrangement creates a liability that you weren't aware of and helping you explore practical, compliant alternatives.",
      "Through strategic HR advisory and proactive compliance reviews, we help businesses protect their interests while preserving the flexibility, trust and human connection that make smaller organizations particularly rewarding places to work. I often refer to this as preventive maintenance for the people side of your business. You invest in maintaining your equipment, protecting your assets and managing operational risk. Your people practices deserve that same degree of attention.",
      "The best time to protect your business isn't when a relationship goes sideways. It's while everything is still good."
    ]
  },

  // July 2027
  {
    slug: 'artificial-harmony-in-the-workplace',
    category: 'HR Advisory',
    title: 'The Danger of Artificial Harmony: Why Polite Teams Struggle to Perform',
    seoTitle: 'Artificial Harmony: Why Polite Teams Underperform',
    metaDescription: 'Discover how artificial harmony undermines team performance and why candid communication, psychological safety and accountability build stronger teams.',
    excerpt: 'A workplace where everyone appears to get along isn\'t necessarily a healthy or high-performing one. Genuine collaboration requires the courage to challenge ideas, communicate expectations, acknowledge shortcomings and hold one another accountable with kindness and respect.',
    date: 'July 2027',
    publishDate: '2027-07-01',
    readTime: '4 min read',
    status: 'published',
    body: [
      "I think we sometimes confuse the absence of conflict with the presence of a healthy workplace culture. Everyone is pleasant. Meetings are cordial. There are few disagreements, and decisions appear to be made collaboratively. And then the meeting ends, and the real conversations begin.",
      "People express their frustrations to colleagues, challenge decisions in private and share concerns with virtually everyone except the person who is in a position to address them. This is what I would describe as artificial harmony, and it can be incredibly detrimental to collective performance.",
      "In her book Dare to Lead, Brené Brown uses a phrase that particularly resonates with me: \"Clear is kind. Unclear is unkind.\" I think we underestimate how frequently our efforts to protect someone else's feelings are actually efforts to protect ourselves from the discomfort of a difficult conversation.",
      "We avoid providing candid feedback. We soften our expectations to the point of ambiguity. We become increasingly frustrated with someone's behaviour without ever giving them a meaningful opportunity to understand its impact or do something differently. And somehow, we convince ourselves we're being kind.",
      "I'd argue that one of the most respectful things we can do for another person is communicate honestly about what we need and expect from them, acknowledge where things aren't working and offer support where it's needed. Avoiding those conversations doesn't serve the individual, the team or the organization.",
      "One of the things I particularly enjoy about working with teams is exploring the diversity of strengths, perspectives and capabilities that exist within them. Not everyone needs to be good at everything. In fact, one of the greatest advantages of working within a team is that we have an opportunity to leverage one another's strengths while supporting each other's development.",
      "But doing that effectively requires a degree of self-awareness and humility. It requires being comfortable acknowledging that someone else might be better equipped to lead a particular initiative, that our approach might not be the most effective one or that we have opportunities for growth ourselves. It also requires being willing to acknowledge when someone isn't contributing in the way the team needs them to.",
      "There's nothing inherently unkind about saying: I see this differently, and I'd like us to explore why; I'm finding it difficult to meet my commitments because these responsibilities aren't being fulfilled; I think there's an opportunity for us to approach this differently; or What support do you need to be successful? These are conversations that should be commonplace within a healthy, high-performing team, not reserved for formal performance reviews or facilitated interventions.",
      "Psychological safety is sometimes misunderstood as creating an environment in which nobody feels uncomfortable. In reality, psychological safety is what allows a team to step into productive discomfort together—knowing that challenging an idea will not jeopardize relationships or standing.",
      "At The Conscious Collective, our team facilitation and leadership advisory work helps Alberta organizations build the trust and communication habits required to replace artificial harmony with authentic collaboration."
    ]
  },

  // June 2027
  {
    slug: 'rethinking-burnout-when-rest-isnt-enough',
    category: 'Leadership',
    title: 'When a Weekend Off Is No Longer Enough: Rethinking Burnout',
    seoTitle: 'Rethinking Burnout: When Rest Is No Longer Enough',
    metaDescription: 'Explore burnout beyond workload and discover how self-awareness, personal boundaries and intentional self-care can support sustainable well-being.',
    excerpt: 'Burnout isn\'t necessarily a consequence of having too much on your plate. Sometimes it\'s a consequence of giving too much of yourself to things that deplete you, while making too little space for the things that replenish you.',
    date: 'June 2027',
    publishDate: '2027-06-01',
    readTime: '4 min read',
    status: 'published',
    body: [
      "I think we have a tendency to oversimplify burnout by attributing it primarily to workload. And while an excessive workload can certainly contribute to burnout, I don't believe the number of hours we work tells the whole story.",
      "Consider how much energy you can expend doing something you're genuinely passionate about and still walk away feeling energized. Now consider how utterly depleted you can feel after spending considerably less time doing something that feels restrictive, frustrating or fundamentally misaligned with who you are. It's not simply about how much we're doing. It's also about what we're doing, how we're experiencing it and what we're giving of ourselves in the process.",
      "We often become so consumed by our responsibilities that we gradually eliminate the very things that sustain us. We sacrifice exercise, meaningful connection, creative pursuits, time outdoors and experiences that bring us genuine pleasure because there are seemingly more important things demanding our attention. And because we're capable, resourceful and accustomed to getting things done, we convince ourselves that we can continue operating this way. Until we can't.",
      "One of the things worth exploring when we begin to experience chronic exhaustion is not simply what we need to remove from our lives, but what we need to reintroduce. What genuinely energizes you? What makes you feel like yourself? What do you enjoy doing that serves absolutely no productive purpose? And when was the last time you made any of those things a priority?",
      "There's an interesting relationship between competence and overextension. When we're particularly capable, we often become the person others rely on. We solve problems, anticipate needs, absorb additional responsibilities and step in when things aren't being handled effectively. But being capable of doing something doesn't necessarily make it our responsibility.",
      "I think it's important to periodically examine the distinction between the responsibilities that genuinely belong to us and those we've assumed, whether out of habit, obligation, a desire to help or a reluctance to disappoint someone. Ask yourself: What am I taking responsibility for that someone else is capable of owning? What expectations have I placed on myself that nobody has actually placed on me? Where am I consistently compromising my own well-being to accommodate the preferences or expectations of others? What am I continuing to tolerate that I have some capacity to change?",
      "These questions require a degree of candour with ourselves because sometimes we're actively participating in the very dynamics that are depleting us. Recognizing that isn't about assigning blame. It's about recognizing where we have agency.",
      "We cannot always control the demands placed on us, but we can examine how we respond to them, what we agree to and what we make ourselves available for. Boundaries aren't about withdrawing from our responsibilities or becoming less committed to the people and organizations we care about. They're about recognizing that our capacity is finite and taking responsibility for how we allocate it.",
      "Sometimes that means saying no. Sometimes it means renegotiating expectations, delegating responsibilities, asking for support or having an uncomfortable conversation that we've been avoiding. And sometimes it means acknowledging that the circumstances in which we're operating are no longer sustainable and that something more significant needs to change.",
      "Of course, not every source of burnout is within our individual control. Unreasonable workloads, unhealthy workplace cultures and inadequate organizational support require attention at an organizational level, too. Personal responsibility doesn't absolve organizations of theirs.",
      "I'm a strong advocate for self-care, but I think we need to broaden our understanding of what it actually means. Self-care isn't exclusively about massages, meditation or taking a weekend away. As lovely as those things may be, they aren't necessarily going to compensate for the way we're living the other 95% of our lives. Sometimes the most meaningful act of self-care is making a difficult decision.",
      "It's protecting your time. Reclaiming your autonomy. Making space for things that excite you. Allowing yourself to rest without first having to justify it through productivity. It's recognizing that your mental health and well-being deserve your attention before they demand it. Because waiting until you're utterly depleted before giving yourself permission to prioritize your own well-being is a particularly unsustainable way to live.",
      "Through personal and leadership coaching at The Conscious Collective, we help individuals explore the patterns, expectations and behaviours that influence how they experience their personal and professional lives. The objective isn't simply to help people become more resilient so they can continue tolerating unsustainable circumstances. It's to help them develop the self-awareness and agency to make more intentional choices about how they live, work and give of themselves.",
      "You don't need to wait until you hit a wall to acknowledge that something needs to change. Nor should the objective of recovery simply be to restore your capacity to return to the very circumstances that depleted you. Perhaps the better objective is to create a life you don't continually need to recover from."
    ]
  },

  // May 2027
  {
    slug: 'from-coexisting-to-connected',
    category: 'Relationships',
    title: 'From Coexisting to Connected: The Art of Conscious Coupling',
    seoTitle: 'From Coexisting to Connected: Conscious Coupling',
    metaDescription: 'Explore conscious coupling and three intentional practices to deepen emotional connection, understand your relational needs and create a fulfilling partnership.',
    excerpt: "Meaningful connection isn't necessarily built through grand romantic gestures. It's cultivated in the ordinary moments of everyday life, through a greater awareness of ourselves, our partners and the relationship we're consciously choosing to create.",
    date: 'May 2027',
    publishDate: '2027-05-01',
    readTime: '4 min read',
    status: 'published',
    body: [
      "There's a significant difference between sharing a life with someone and actually experiencing life with them. And I think it's remarkably easy to lose sight of that distinction, particularly in long-term relationships.",
      "We establish routines, divide responsibilities, raise families, pursue careers and become quite proficient at navigating the practicalities of life together. We might even genuinely enjoy the life we've built. But somewhere along the way, we can become less curious about one another. We stop asking questions because we assume we already know the answers. We become familiar with one another's presence without necessarily being present with one another. And familiarity, while comforting, isn't necessarily connection.",
      "The premise of conscious coupling is relatively simple, although the practice of it isn't always. It's about developing a greater awareness of who we are, what we want, what we need, what we desire and how we show up in our relationships. It's about extending that same curiosity to our partners and exploring what we want to experience together, without losing sight of who we are as individuals.",
      "One of the things I find particularly interesting about long-term relationships is that we often establish expectations of one another based on who we were when the relationship began. But people evolve. Our interests change. Our desires shift. What we need from a relationship at thirty may be considerably different from what we need at forty-five. Are we giving ourselves and our partners permission to evolve? And are we having meaningful conversations about what that evolution means for the relationship?",
      "Conscious coupling invites us to move away from operating on assumptions and established patterns and toward making more intentional choices about how we relate to one another. It's not about becoming the perfect partner or creating the perfect relationship. It's about becoming an active participant in the relationship you're creating.",
      "While I certainly appreciate a beautiful vacation or an elaborate date night, I don't believe meaningful connection is sustained through occasional grand gestures. It's cultivated in the seemingly insignificant moments that make up the majority of our lives. Here are three practices worth exploring:",
      "1. Be Intentional About How You Receive One Another: Think about how you greet your partner when they come home. Do you acknowledge their presence with genuine enthusiasm? Do you look up from what you're doing? Do you reach for them? Or has their arrival become so familiar that it barely registers? There's something quite lovely about feeling that someone is genuinely delighted by your presence. And there is a difference between knowing you're loved and regularly experiencing what it feels like to be loved.",
      "2. Replace Assumptions With Curiosity: Familiarity can create a false sense of knowing. We assume we know what our partner is thinking, what motivates their behaviour, what they need from us and even how they'll respond before we've given them an opportunity to do so. Rather than interpreting, advising or immediately trying to resolve something, get curious. Ask questions. Listen without formulating your response. Give your partner the opportunity to express themselves without filtering their experience through your own assumptions. You might be surprised by what you discover about someone you thought you already knew.",
      "3. Create Space for Connection Without an Agenda: Not every interaction needs to serve a practical purpose. When was the last time you had a conversation that wasn't about work, children, finances, household responsibilities or something that needed to be resolved? When was the last time you flirted with one another? Explored an interesting idea together? Laughed about something ridiculous? Shared something you were excited about simply because you wanted them to experience your excitement? Connection doesn't always require more time. Sometimes it requires being more intentional with the time we already share.",
      "I don't believe there is a universally correct way to experience a relationship. What feels deeply fulfilling to one person may feel entirely insufficient to another. What connection looks like for one couple may look considerably different for another. The objective isn't to conform to someone else's definition of a successful relationship. It's to develop enough awareness of yourselves and one another to create something that is genuinely fulfilling for both of you.",
      "Through Conscious Coupling™ coaching at The Conscious Collective, we support individuals and couples in exploring their relational patterns, understanding their individual and shared wants, needs and desires, and becoming more intentional about how they experience connection. The work isn't about prescribing what your relationship should look like. It's about helping you discover what you want it to look like and recognizing the role you play in creating it. A fulfilling relationship isn't simply something we find ourselves in. It's something we actively participate in creating."
    ]
  },

  // April 2027
  {
    slug: 'when-your-business-outgrows-founder-led-hr',
    category: 'HR Advisory',
    title: 'What Happens When Your Business Outgrows Founder-Led HR?',
    seoTitle: 'When Your Business Outgrows Founder-Led HR',
    metaDescription: 'Discover how fractional HR and intentional people strategies help growing businesses scale, strengthen leadership and preserve organizational culture.',
    excerpt: 'The informal people practices that served your business well when you had five employees may become the very things that undermine its performance at fifty. Growing your business requires an equally intentional approach to evolving how you lead and manage your people.',
    date: 'April 2027',
    publishDate: '2027-04-01',
    readTime: '4 min read',
    status: 'published',
    body: [
      "\"We're like a family here.\"",
      "It's something I hear frequently from small business owners, and I appreciate the sentiment behind it. There's often a genuine sense of connection, loyalty and shared purpose that makes working for a smaller organization particularly rewarding. But when your family grows from five people to seventy-five, the way you've historically operated and made decisions isn't necessarily going to serve you well.",
      "And that's not an indication that something has gone wrong. It's an indication that your business has evolved. The question is whether your people practices have evolved alongside it.",
      "In the early stages of a business, the founder is often the central point of connection. They know everyone personally, communicate expectations directly and make decisions based on their intimate knowledge of the business and its people. As the organization grows, layers of leadership are introduced, more people become involved in decision-making, and increasingly complex relationships develop across the organization. Suddenly, you're experiencing challenges that simply didn't exist before.",
      "Employees are receiving conflicting direction from different managers. Compensation decisions are being made inconsistently. Exceptional technical employees are being promoted into leadership positions without being equipped to lead. Different departments are developing their own ways of operating, sometimes at the expense of the collective. And the business owner, who should arguably be spending more time working on the business, is spending an increasing amount of time navigating interpersonal friction and employee relations issues. Sound familiar?",
      "There's often a reluctance among small business owners to introduce more formal people practices because they're concerned about losing the very culture that made their organization successful. I understand that concern. I'm not particularly fond of unnecessary bureaucracy either. But there's a significant difference between introducing bureaucracy and creating clarity.",
      "A well-developed HR strategy should reflect the organization's culture, or perhaps more importantly, the culture it aspires to create. If autonomy is something you value, your people practices should support autonomy. If accountability is important to you, your leaders need a shared understanding of what accountability looks like. If you want a collaborative workplace, your organizational structure and performance expectations should reinforce collaboration rather than inadvertently undermine it. The objective isn't to make your small business operate like a large corporation. It's to ensure that the qualities you value most about your organization aren't lost as it grows.",
      "A growing organization needs more than someone to administer benefits, prepare employment agreements and maintain employee records. Those functions are important, but they don't address the broader strategic questions that influence organizational performance. Some of the most valuable investments a growing business can make include:",
      "Leadership development: Equipping managers with the skills, confidence and shared expectations necessary to lead effectively and consistently.",
      "Compensation strategy: Establishing a fair, competitive and financially sustainable approach to rewarding employees.",
      "Role clarity and accountability: Ensuring people understand what they're responsible for, what decisions they're empowered to make and how their contributions support the broader business.",
      "Performance management: Creating an environment where meaningful feedback, professional development and accountability are part of everyday operations.",
      "Intentional culture development: Establishing a shared understanding of how people are expected to work together, regardless of where they sit within the organization.",
      "These aren't simply HR initiatives. They're foundations for sustainable business growth. And they're considerably easier to establish proactively than they are to introduce when the organization is already experiencing the consequences of their absence.",
      "One of the advantages of fractional HR is that it gives small and medium-sized businesses access to experienced, strategic HR leadership without the financial commitment of a full-time senior-level hire. At The Conscious Collective, we work alongside business owners and leadership teams to develop people strategies that reflect their operational realities, organizational values and growth ambitions.",
      "Our objective isn't to create an organization that's dependent on HR to navigate every people-related challenge. It's to build organizational and leadership capabilities that enable people to operate effectively, confidently and consistently. I often describe this as preventive maintenance for organizational performance. You wouldn't intentionally neglect the infrastructure that supports the operational side of your business until it fails. Why would you take that approach with the people side?",
      "Growing your business doesn't mean abandoning what made it special. It means becoming more intentional about preserving it."
    ]
  },

  // March 2027
  {
    slug: 'why-leadership-offsites-fail',
    category: 'HR Advisory',
    title: 'Why Most Leadership Offsites Fail by Monday Morning',
    seoTitle: 'Why Leadership Offsites Fail by Monday Morning',
    metaDescription: 'Discover why leadership retreats fail to produce lasting change and how to translate retreat insights into sustainable behavioural and team performance.',
    excerpt: "A great leadership retreat can generate meaningful insights, strengthen relationships and inspire change. But the real value isn't in what happens during the retreat. It's in what happens when everyone returns to work.",
    date: 'March 2027',
    publishDate: '2027-03-01',
    readTime: '4 min read',
    status: 'published',
    body: [
      "I've never been particularly interested in facilitating a leadership retreat simply for the sake of having a great day together. Don't get me wrong. There's tremendous value in stepping away from the day-to-day demands of running a business, creating space for meaningful conversations and challenging ourselves to think differently.",
      "But if everyone leaves feeling inspired on Friday and returns to the same patterns of behaviour on Monday, what have we actually accomplished? Inspiration is relatively easy to generate. Sustainable behavioural change is considerably more difficult. And that's where I think many leadership development initiatives fall short.",
      "Some incredible aha moments can happen in a classroom or during a facilitated workshop. People gain a greater understanding of themselves, develop an appreciation for how others operate and recognize patterns that may be undermining their effectiveness. But understanding something intellectually and integrating it into how we consistently show up are two very different things.",
      "It's relatively easy to practise active listening when you're sitting in a beautiful retreat space, removed from operational pressures and competing priorities. It's considerably more challenging when you're behind schedule, frustrated with a colleague and managing an increasingly dissatisfied client. And yet, that's precisely when the learning matters most. The real measure of effective leadership development isn't how much someone learns. It's what they do differently as a result of what they've learned.",
      "One of the things that fascinates me about human development is the extent to which our personal and professional patterns overlap. How we navigate conflict, respond to criticism, communicate expectations, establish boundaries and manage our own discomfort isn't necessarily confined to one area of our lives. The person who avoids difficult conversations at home may also struggle to address underperformance at work. The person who habitually assumes responsibility for everything may find it difficult to delegate. The person who values independence may struggle to ask for support. We don't suddenly become different people when we walk through the office door.",
      "This is why I believe effective leadership development must extend beyond the acquisition of leadership skills. It requires developing a greater understanding of ourselves, the patterns that influence our behaviour and the impact we have on the people around us. Without that awareness, we risk simply adding more tools to an existing set of unexamined behaviours.",
      "An effective leadership retreat should create the conditions for meaningful dialogue, greater self-awareness and collective alignment. But it should also establish a foundation for what happens next. That means:",
      "Prioritizing depth over volume: I'd rather facilitate two meaningful conversations that fundamentally change how a team operates than cover ten topics that generate little more than intellectual stimulation.",
      "Creating space for candour: Real progress requires a willingness to explore uncomfortable dynamics, challenge assumptions and acknowledge what's getting in the way of collective performance.",
      "Translating insights into action: What does this learning actually mean for how we communicate, make decisions, navigate conflict and hold one another accountable?",
      "Building in opportunities for integration: Establishing commitments, reinforcing new behaviours and creating space to reflect on what's working and what isn't.",
      "The objective isn't to leave with a beautifully articulated list of intentions. It's to develop a shared understanding of how the team intends to operate differently and a practical way of getting there.",
      "At The Conscious Collective, we approach leadership retreats and team development workshops as catalysts for change, not isolated events. One of the things we are particularly intentional about is working with our clients beyond the facilitated experience to help integrate the learning into their workplaces. Through ongoing coaching, facilitated conversations, practical application and accountability, we help leaders and teams translate what they've learned into how they actually operate.",
      "Because developing a high-performing team isn't a one-day exercise. It requires an ongoing commitment to self-awareness, collective development and intentional behavioural change. And while the aha moments are wonderful, the real magic happens when someone recognizes an old pattern in the moment and consciously chooses to respond differently. That's when learning becomes development. That's when development begins to influence performance. And that's where the real return on your investment lies.",
      "Don't just invest in a great leadership retreat. Invest in what your people become as a result of it."
    ]
  },

  // February 2027
  {
    slug: 'when-career-success-costs-relationship-connection',
    category: 'Relationships',
    title: 'When Your Relationship Becomes Another Thing to Manage',
    seoTitle: 'When Career Success Comes at the Cost of Connection',
    metaDescription: 'Discover how ambitious couples can move beyond managing daily responsibilities, recognize unhelpful relationship patterns and rebuild meaningful connection.',
    excerpt: "Being exceptionally good at managing a life together doesn't necessarily mean you're good at connecting with one another. When ambition, responsibility and competing priorities consume our attention, even the most capable couples can lose sight of what it means to be partners.",
    date: 'February 2027',
    publishDate: '2027-02-01',
    readTime: '4 min read',
    status: 'published',
    body: [
      "There's an interesting irony in relationships between highly capable, driven individuals. The very qualities that contribute to their professional success can, when left unchecked, undermine their personal relationships.",
      "They're resourceful, independent, accustomed to solving problems and capable of managing an extraordinary number of competing priorities. And somewhere along the way, without necessarily realizing it, they start applying those same competencies to their relationship. Conversations become increasingly transactional: Who's picking up the kids? What's happening this weekend? Did you book the flights? What's for dinner? They're exceptionally good at managing a life together, but how much of that life are they actually experiencing together?",
      "In my work with individuals, leaders and teams, I'm continually fascinated by how the patterns that serve us well in one area of our lives can work against us in another. Our independence can make it difficult to ask for support. Our resourcefulness can lead us to assume responsibility for things we would rather share. Our efficiency can come at the expense of curiosity, patience and presence. And our ability to manage a seemingly endless list of responsibilities can inadvertently make our relationships feel like another responsibility to manage.",
      "The frustration that surfaces over household chores, forgotten appointments or competing priorities is often about something considerably more meaningful. Perhaps it's a desire to feel considered, appreciated or supported. Perhaps it's the frustration of feeling that your contributions go largely unnoticed. Or perhaps it's simply missing the experience of being genuinely enjoyed by your partner. The challenge is that we often communicate our frustrations far more effectively than we communicate the needs underlying them.",
      "We have a tendency to assume that the people closest to us should intuitively understand what we need. And when they don't, we sometimes interpret that as an indication of how much they care. But what feels painfully obvious to one person may not even be on the other person's radar. Before we can effectively communicate what we need from someone else, we need to understand it ourselves.",
      "Is it really about the dishes? Or is it about wanting to feel that someone is paying attention to what you're carrying? Are you frustrated by your partner's demanding schedule, or are you missing the experience of feeling desired and prioritized? And equally important, how are you showing up in the relationship? Are you extending the same curiosity, consideration and attention that you're hoping to receive? These aren't always comfortable questions, but they're worthwhile ones.",
      "We invest considerable time and energy in developing our businesses, advancing our careers and improving our professional capabilities. Yet we often expect our most intimate relationships to flourish on whatever time and energy remain. Connection requires intentionality.",
      "That doesn't necessarily mean elaborate date nights, romantic gestures or another commitment on an already overcrowded calendar. Sometimes it means putting down your phone, being genuinely curious about your partner's experience or having a conversation that serves absolutely no practical purpose. It means creating space to experience one another as individuals, not simply as contributors to a shared household.",
      "Through relationship coaching at The Conscious Collective, we help individuals and couples develop greater self-awareness, recognize the patterns that influence how they show up in their relationships, and become more intentional about the connections they want to create. Because building a successful life together and building a fulfilling relationship are two very different things. One doesn't automatically produce the other."
    ]
  },

  // January 2027
  {
    slug: 'retain-top-talent-when-competitors-pay-more',
    category: 'HR Advisory',
    title: 'How to Keep Your Best People When Your Competitors Can Pay More',
    seoTitle: 'How to Retain Top Talent When Competitors Pay More',
    metaDescription: 'Discover how small and medium-sized businesses can retain top talent, foster high performance and become employers of choice without offering the highest salaries.',
    excerpt: "Competing for exceptional talent doesn't necessarily require the deepest pockets. Small and medium-sized businesses have unique advantages when it comes to attracting and retaining high performers, but they need to be intentional about leveraging them.",
    date: 'January 2027',
    publishDate: '2027-01-01',
    readTime: '4 min read',
    status: 'published',
    body: [
      "You've invested in developing someone. They're exceptional at what they do, your clients love them, and they've become an integral part of your team. Then along comes a competitor with deeper pockets and an attractive compensation package. How do you compete with that?",
      "Perhaps the better question is: What are you offering that your competitors can't? Too often, small and medium-sized businesses assume they're at a disadvantage in the competition for talent because they're looking at it through a very narrow lens. Compensation matters, absolutely. But it's only one component of the employment experience.",
      "I'm a big advocate for creating exceptional workplace cultures, but I'm equally unwilling to pretend that a great culture compensates for inadequate pay. People have financial obligations and aspirations of their own. It's unreasonable to expect employees to make significant financial sacrifices simply because they enjoy working for you. Being an employer of choice requires a commitment to fair and competitive compensation. But being competitive doesn't necessarily mean being the highest-paying employer. Money matters. So does the experience of earning it.",
      "Larger organizations may have deeper pockets, more sophisticated benefits programs and greater brand recognition. But size also introduces complexity, bureaucracy and a degree of separation between employees, decision-makers and the impact of their work. Smaller businesses have an opportunity to offer something different:",
      "Access to leadership: Meaningful relationships with the people making decisions and opportunities to influence the direction of the business.",
      "Autonomy: Greater ownership over work and the freedom to exercise judgment, innovate and contribute ideas.",
      "Accelerated development: Exposure to different areas of the business and opportunities to take on meaningful responsibilities earlier in one's career.",
      "Flexibility: The ability to make practical, human-centred decisions without navigating layers of corporate approvals.",
      "Meaningful contribution: A visible connection between an individual's efforts and the success of the organization.",
      "For the right people, these things can be extraordinarily valuable. But none of these advantages exist simply because you're a small business. You have to be intentional about creating them.",
      "High performers don't necessarily want an easier workplace. They want a better one. They want to work alongside people who give a damn. They want competent leadership, meaningful challenges, clear expectations and colleagues who take responsibility for their contributions. One of the quickest ways to disengage an exceptional employee is to consistently reward their competence with more work while tolerating mediocrity elsewhere in the organization. And yet, businesses do this all the time. Eventually, the very qualities that make someone valuable to the organization become the reasons they're exhausted by it.",
      "Being a people-centred employer doesn't mean abandoning standards, avoiding difficult conversations or accommodating every individual preference at the expense of the collective. High performance and human-centred leadership are not mutually exclusive. In fact, when done well, they reinforce one another.",
      "If your best people can't see a future for themselves within your organization, they'll eventually start imagining one somewhere else. Smaller businesses may not have an extensive corporate ladder, but development and advancement aren't synonymous with promotion. Growth can come through increased autonomy, specialized expertise, mentorship, leadership opportunities or participation in the financial success of the business.",
      "The key is understanding what growth actually means to the individual. Get curious about what your people want for themselves, what's preventing them from doing their best work and where their aspirations intersect with the ambitions of your business. And please, don't wait until someone hands you their resignation to start having those conversations. Retention should be an ongoing leadership practice, not a reactive HR exercise.",
      "Retaining exceptional people has a direct bearing on productivity, profitability, client relationships and your organization's capacity to grow. At The Conscious Collective, we help small and medium-sized businesses intentionally create the conditions in which both their people and their businesses can thrive.",
      "Through strategic HR advisory, leadership development, coaching and facilitation, we help organizations develop sustainable compensation strategies, strengthen leadership capabilities, foster accountability and build workplace cultures that enable high performance. You may never have the deepest pockets in your industry. But you can build an organization that people would think twice about leaving, even when presented with a bigger paycheque.",
      "Being an employer of choice isn't about being the employer everyone wants to work for. It's about being the employer the right people want to work for. And that is something worth building intentionally."
    ]
  },

  // December 2026
  {
    slug: 'the-patterns-we-love-by',
    category: 'Relationships',
    title: 'The Patterns We Love By: Why We Keep Having the Same Argument',
    seoTitle: 'The Patterns We Love By: Understanding Relationship Patterns',
    metaDescription: 'Discover The Patterns We Love By, a guided exploration of relationship patterns, self-awareness and becoming more intentional about how we experience love.',
    excerpt: 'The circumstances may change, but the way we respond to one another often remains remarkably consistent. Understanding the patterns we bring into our relationships gives us an opportunity to move beyond familiar reactions and become more intentional about how we experience connection.',
    date: 'December 2026',
    publishDate: '2026-12-01',
    readTime: '4 min read',
    featured: true,
    status: 'published',
    body: [
      "Have you ever found yourself in the middle of an argument with someone and thought, how the hell did we end up here again? The subject of the disagreement might be different, but the conversation unfolds in a remarkably familiar way.",
      "One person pushes for resolution while the other withdraws. One becomes defensive while the other becomes increasingly critical. One accommodates to keep the peace while quietly accumulating resentment. And despite our best intentions, we find ourselves participating in the very dynamics we claim we no longer want to experience.",
      "What I find particularly interesting about relationships is how much of what we do within them happens without a great deal of conscious thought. We operate from patterns.",
      "Each of us enters into relationships with an existing collection of beliefs, expectations, behaviours and ways of relating to others. These have been influenced by our upbringing, our experiences, the relationships we've observed and the relationships we've participated in. Some of these patterns serve us exceptionally well. They contribute to our capacity for empathy, connection, generosity and intimacy. Others may have served a meaningful purpose at some point in our lives but no longer support the kinds of relationships we want to experience.",
      "Perhaps you've learned to anticipate other people's needs while neglecting your own. Perhaps you've become particularly adept at avoiding difficult conversations. Perhaps you seek reassurance through proximity, or you've learned to protect your independence by creating distance. None of these behaviours, in isolation, tells the whole story of who you are. But understanding where they show up, what influences them and how they impact your relationships is worth exploring.",
      "Relationships become particularly interesting when our individual patterns begin interacting with someone else's. Your desire to resolve a disagreement immediately might intersect with someone else's need for time to process. Your tendency to accommodate might complement someone else's tendency to take charge, at least until you begin to feel that your preferences don't matter. Your efforts to demonstrate love might not align with how your partner wants to experience it.",
      "Neither person necessarily has malicious intentions. In fact, both may be genuinely trying to preserve the relationship while inadvertently contributing to a dynamic that undermines it. Understanding this doesn't mean excusing hurtful behaviour or accepting circumstances that don't serve us. It does, however, invite us to become more curious about what's actually happening between us rather than immediately attributing the problem to the other person.",
      "One of the central premises of my book, The Patterns We Love By, is that awareness creates an opportunity for choice. It's difficult to intentionally change something we haven't yet recognized. Rather than focusing exclusively on what your partner is doing, consider becoming a little more curious about your own experience: What do I tend to do when I feel disappointed, misunderstood or disconnected? What am I hoping to experience when I respond this way? Have I actually communicated what I want or need, or am I expecting the other person to figure it out? Is the way I'm showing up consistent with the kind of relationship I want to experience? What might I choose to do differently?",
      "These aren't always comfortable questions to explore, particularly when we're understandably frustrated by someone else's behaviour. But there is considerable value in understanding the role we play in the dynamics we experience. That doesn't mean assuming responsibility for someone else's behaviour, nor does it mean that every relationship can or should be preserved. Sometimes greater self-awareness helps us change how we participate in a relationship. Sometimes it helps us recognize that the relationship itself isn't aligned with what we want. Both are valuable discoveries.",
      "I wrote The Patterns We Love By because I believe there is tremendous value in developing a deeper understanding of ourselves within the context of our relationships. Not so that we can become more desirable partners. Not so that we can figure out how to make someone love us differently. And certainly not so that we can conform to someone else's definition of a successful relationship. But so that we can become more conscious participants in our own relational experiences.",
      "Through guided reflection, practical exercises and an exploration of the beliefs, expectations and behavioural patterns we carry, the book invites you to become more curious about who you are, what matters to you and how you want to experience connection. Whether you're single, in a relationship, navigating a separation or simply interested in understanding yourself better, this work is about you. The relationship is the context in which we explore it.",
      "We don't necessarily get to choose the patterns we've learned, but we can become more intentional about the patterns we continue to live and love by."
    ]
  },

  // --- Previously Published Articles ---

  // June 2026
  {
    slug: 'ready-for-relationship-coach',
    category: 'Relationships',
    title: '5 Signs You Are Ready for a Relationship Coach',
    excerpt: 'Relationship coaching is not just for people in crisis. It is for anyone ready to build something better in love, in communication, and in how they show up for the people who matter most.',
    date: 'June 2026',
    readTime: '5 min read',
    status: 'published',
    body: [
      'There is still a misconception that coaching is something you seek only after everything has broken down. In reality, the people who benefit most from relationship coaching are often high-achieving, self-aware individuals who recognize that their communication patterns might be holding their connections back.',
      'Sign 1: You repeat the same argument. The topic changes, but the emotional trajectory remains the same. Coaching helps you identify the core issue beneath the surface so you can break the pattern.',
      'Sign 2: You feel chronically misunderstood. You say one thing, but your partner or colleague hears something completely different. This is often an attachment and communication pattern issue that responds well to targeted tools.',
      'Sign 3: You are navigating a major life transition. Moving in together, marriage, changing careers, or entering the dating world after a long relationship are high-leverage moments where coaching provides clarity.',
      'Sign 4: You are highly successful professionally but struggle in personal relationships. Many driven professionals find that the determination that fuels career success can inadvertently create distance at home.',
      'Sign 5: You want more depth and ease. The willingness to invest in your relationships before an emergency arises is a mark of true self-awareness.',
      'The Conscious Collective offers personal growth and relationship coaching programs designed to help individuals and couples create enduring connection.'
    ]
  },

  // May 2026
  {
    slug: 'cost-of-disengagement',
    category: 'Team Performance',
    title: 'The Hidden Cost of a Disengaged Team — And What To Do About It',
    excerpt: 'A disengaged employee costs an organization up to 34% of their annual salary in lost productivity. But the real cost goes far beyond the numbers. Here is what disengagement looks like and how to turn it around.',
    date: 'May 2026',
    readTime: '6 min read',
    status: 'published',
    body: [
      'Disengagement rarely announces itself loudly. It looks like meetings where no one volunteers suggestions, projects completed with minimum effort, and high performers who quietly stop contributing extra energy.',
      'Gallup research consistently shows that only about 23% of employees globally are actively engaged at work. That means a substantial portion of any workforce is simply going through the motions.',
      'What causes disengagement? It is rarely compensation alone. The primary drivers are unclear expectations, a lack of psychological safety, and a disconnect between stated corporate values and daily leadership decisions.',
      'The turnaround begins with genuine listening without defensiveness. It continues with leaders who model accountability, address bottlenecks, and ensure team members see how their daily contributions matter.',
      'The Conscious Collective partners with Alberta organizations to diagnose the root causes of disengagement and build practical leadership systems that rebuild trust.'
    ]
  },
  {
    slug: 'human-centred-leadership',
    category: 'Leadership',
    title: 'What Human-Centred Leadership Actually Looks Like in Practice',
    excerpt: 'Leadership is a daily practice of showing up with clarity, empathy, and intention. Here is what that looks like when workplace culture and performance align.',
    date: 'May 2026',
    readTime: '5 min read',
    status: 'published',
    body: [
      'Leadership is often treated as a formal title—something achieved once you attain a specific position or salary tier. But the leaders who build lasting impact understand that leadership is fundamentally relational.',
      'Human-centred leadership is not soft; it is strategic. When team members feel seen, supported, and psychologically safe, teams perform at their highest capabilities.',
      'In practice, human-centred leadership means listening before reacting, offering candid feedback with care, and addressing organizational friction early.',
      'At The Conscious Collective, we coach leaders at every stage to develop the emotional intelligence and operational clarity required to lead high-performing, resilient teams.'
    ]
  },

  // April 2026
  {
    slug: 'workplace-culture-transformation',
    category: 'Culture',
    title: 'Where Culture Meets Performance: Building Workplaces That Thrive',
    excerpt: 'Culture is not what is posted on your office wall. It is what happens in your meetings, your feedback conversations, and the moments in between.',
    date: 'April 2026',
    readTime: '4 min read',
    status: 'published',
    body: [
      'Many organizations spend considerable resources defining core values, only to find those statements disconnected from daily office reality. The gap between stated culture and lived experience is where trust erodes.',
      'Building an authentic workplace culture begins with an honest assessment of current team dynamics: which behaviors get rewarded, which conversations get avoided, and how safe employees feel speaking up.',
      'When culture and strategy align, collaboration deepens and organizational performance follows. Culture is a living system shaped by every interaction leadership models.',
      'The Conscious Collective helps businesses close the gap between values and execution through targeted advisory and team facilitation.'
    ]
  },
  {
    slug: 'conscious-communication',
    category: 'Relationships',
    title: 'The Communication Shifts That Change Everything',
    excerpt: 'Whether in a boardroom or a relationship, how we communicate shapes how we connect. Three foundational shifts that transform the quality of every conversation.',
    date: 'April 2026',
    readTime: '5 min read',
    status: 'published',
    body: [
      'Most communication hurdles are not about vocabulary; they stem from underlying assumptions, emotional triggers, and entrenched habits.',
      'Three shifts significantly improve the quality of any conversation:',
      'First, move from automatic reaction to intentional response. Taking a deliberate breath before responding breaks habitual defensiveness.',
      'Second, replace assumptions with curiosity. Asking "Can you tell me more about your perspective?" opens dialogue where statements shut it down.',
      'Third, acknowledge before resolving. Confirming what the other person has expressed before proposing solutions defuses tension instantly.',
      'These practices form the core of our communication coaching for executives, teams, and couples.'
    ]
  },

  // March 2026
  {
    slug: 'fractional-hr-guide',
    category: 'HR Advisory',
    title: 'Is Fractional HR Right for Your Business? A Practical Guide',
    excerpt: 'Senior-level HR expertise without the full-time overhead. We break down when fractional HR makes sense, what to expect, and how to get the most from the partnership.',
    date: 'March 2026',
    readTime: '5 min read',
    status: 'published',
    body: [
      'For many growing small and mid-sized businesses, human resources is either managed informally by a founder or handled by a junior coordinator without senior strategic guidance.',
      'Fractional HR bridges this gap by bringing experienced People & Culture leadership into your business on a flexible, part-time or project retainer.',
      'This model is ideal during rapid hiring phases, reorganizations, or when setting up performance management, compensation structures, or compliance policies.',
      'The Conscious Collective provides fractional HR services that pair strategic clarity with deep understanding of organizational dynamics.'
    ]
  },
  {
    slug: 'psychological-safety',
    category: 'Team Performance',
    title: 'Psychological Safety Is Not a Buzzword. Here Is How to Build It.',
    excerpt: 'Teams that feel safe to speak up, take risks, and share mistakes outperform those that do not. Building psychological safety requires consistent leadership intention.',
    date: 'March 2026',
    readTime: '6 min read',
    status: 'published',
    body: [
      'Psychological safety is the shared belief that team members will not be humiliated or penalized for asking questions, raising concerns, or admitting mistakes.',
      'It is not about avoiding accountability or maintaining constant pleasantness; it is about creating an environment where candid feedback and creative risks are supported.',
      'Building safety requires leaders to acknowledge their own missteps, respond constructively to bad news, and actively seek out input from quieter team members.',
      'Our facilitated workshops help organizations establish the psychological safety required for innovative, high-trust collaboration.'
    ]
  },

  // February 2026
  {
    slug: 'personal-transformation',
    category: 'Personal Growth',
    title: 'Personal Evolution as the Foundation of Collective Impact',
    excerpt: 'Every organization is made of people. When individuals grow in self-awareness, communication, and emotional intelligence, the entire system rises with them.',
    date: 'February 2026',
    readTime: '4 min read',
    status: 'published',
    body: [
      'We often compartmentalize personal growth and professional performance as though they exist in separate worlds. But the self-awareness a leader cultivates at home informs how they lead in every business meeting.',
      'Understanding your triggers, habits, and blind spots enables you to communicate with greater clarity and navigate complexity with resilience.',
      'At The Conscious Collective, we believe personal and organizational evolution go hand in hand. Our coaching and advisory services are designed to develop grounded individuals who lead thriving workplaces.'
    ]
  }
];

export const isPostReleased = (post: BlogPost, isPreview: boolean = false): boolean => {
  if (isPreview) return true;
  if (!post.publishDate) return post.status === 'published';

  const [year, month, day] = post.publishDate.split('-').map(Number);
  const releaseTime = new Date(year, month - 1, day, 0, 0, 0).getTime();
  return Date.now() >= releaseTime;
};

export const getActiveBlogPosts = (isPreview: boolean = false): BlogPost[] => {
  return blogPosts.filter((post) => isPostReleased(post, isPreview));
};

export const publishedBlogPosts = blogPosts.filter((p) => isPostReleased(p, false));
export const stagedBlogPosts = blogPosts.filter((p) => !isPostReleased(p, false));
