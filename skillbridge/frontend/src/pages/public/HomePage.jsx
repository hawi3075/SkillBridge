import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { skillApi, userApi } from '../../services/api';
import SkillCard from '../../components/cards/SkillCard';
import UserCard from '../../components/cards/UserCard';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import {
  ArrowRight, Search, CheckCircle2, Users, BookOpen, Calendar,
  Star, Shield, Zap, TrendingUp, GraduationCap, Video, Award,
  ArrowRightLeft, MessageSquare, Globe, ChevronDown, ChevronUp, Play
} from 'lucide-react';

/* ─── static data ─────────────────────────────────────────────────── */
const STATS = [
  { value: '24K+',  label: 'Active Learners',    color: '#60A5FA' },
  { value: '1,420', label: 'Live Exchanges',      color: '#34D399' },
  { value: '340+',  label: 'Skills Covered',      color: '#F472B6' },
  { value: '4.9★',  label: 'Average Rating',      color: '#FBBF24' },
];

const HOW_STEPS = [
  {
    num: '01',
    icon: GraduationCap,
    title: 'Build your profile',
    body: 'List the skills you can teach and the ones you want to learn. It takes under two minutes.',
    color: '#3B82F6',
    bg: '#1E3A5F',
  },
  {
    num: '02',
    icon: Users,
    title: 'Get matched instantly',
    body: 'Our algorithm finds peers whose skills perfectly complement yours — with a transparent match score.',
    color: '#10B981',
    bg: '#064E3B',
  },
  {
    num: '03',
    icon: Video,
    title: 'Schedule & learn',
    body: 'Book a video session, exchange knowledge 1-on-1, then leave a verified review.',
    color: '#A78BFA',
    bg: '#2E1065',
  },
];

const TESTIMONIALS = [
  {
    text: '"I swapped React lessons for Figma coaching. Best learning experience I\'ve ever had — faster and way more fun than any course."',
    name: 'Alex M.',
    role: 'Full-Stack Developer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    stars: 5,
  },
  {
    text: '"Found a data-science peer who wanted Spanish lessons. We\'ve been meeting weekly for three months. My ML skills doubled."',
    name: 'Sofia R.',
    role: 'Data Scientist',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia',
    stars: 5,
  },
  {
    text: '"As a junior dev I had nothing expensive to offer — but I spoke Portuguese. That alone got me a senior mentor."',
    name: 'Lucas P.',
    role: 'Junior Developer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lucas',
    stars: 5,
  },
];

const FAQS = [
  { q: 'How does SkillBridge work?', a: 'SkillBridge matches you with peers who can teach what you want to learn, in return for what you can teach them. You propose an exchange, chat, book a video session, and both walk away with new skills.' },
  { q: 'Is it really free?', a: 'Peer-to-peer exchanges are 100 % free — you trade knowledge, not money. There are no subscriptions or hidden fees for 1-on-1 exchanges.' },
  { q: 'What if I\'m a beginner with nothing to teach?', a: 'Everyone has something valuable! Native language skills, writing, basic coding, design feedback, or even productivity habits — these are all in demand.' },
  { q: 'How are sessions hosted?', a: 'Sessions use Jitsi Meet links generated automatically from your dashboard. You pick the time, both parties confirm, and a calendar invite is created.' },
  { q: 'How do I know the person is legit?', a: 'Reviews are only unlocked after a verified completed exchange, so every rating is earned. Active moderation keeps the community safe.' },
];

/* ─── component ───────────────────────────────────────────────────── */
export const HomePage = () => {
  const [categories, setCategories]       = useState([]);
  const [featuredMentors, setFeaturedMentors] = useState([]);
  const [trendingSkills, setTrendingSkills]   = useState([]);
  const [loading, setLoading]             = useState(true);
  const [activeFaq, setActiveFaq]         = useState(null);
  const [searchQuery, setSearchQuery]     = useState('');

  useEffect(() => {
    (async () => {
      try {
        const [catsRes, mentorsRes, skillsRes] = await Promise.all([
          skillApi.getCategories(),
          userApi.getUsers({ isMentor: true, limit: 3, sort: 'rating' }),
          skillApi.getSkills({ limit: 6 }),
        ]);
        if (catsRes.success)    setCategories(catsRes.data || []);
        if (mentorsRes.success) setFeaturedMentors(mentorsRes.data || []);
        if (skillsRes.success)  setTrendingSkills((skillsRes.data || []).slice(0, 6));
      } catch {}
      finally { setLoading(false); }
    })();
  }, []);

  return (
    <div className="hp-root">

      {/* ══════════════════════════════════════════════════════
          HERO — dark gradient
      ══════════════════════════════════════════════════════ */}
      <section className="hp-hero">
        {/* grid lines bg */}
        <div className="hp-hero-grid" aria-hidden="true" />
        {/* glow orbs */}
        <div className="hp-orb hp-orb-1" aria-hidden="true" />
        <div className="hp-orb hp-orb-2" aria-hidden="true" />

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-5 py-3">

            {/* left */}
            <div className="col-lg-6">
              {/* eyebrow */}
              <div className="hp-eyebrow">
                <span className="hp-eyebrow-dot" />
                Peer-to-Peer Skill Exchange Platform
              </div>

              <h1 className="hp-h1">
                Trade Skills.<br />
                <span className="hp-h1-accent">Grow Together.</span>
              </h1>

              <p className="hp-subhead">
                SkillBridge connects you with learners who have exactly what you need — and need exactly what you have. No money, just knowledge.
              </p>

              {/* search bar */}
              <form
                className="hp-search"
                onSubmit={e => { e.preventDefault(); if (searchQuery.trim()) window.location.href = `/skills?search=${encodeURIComponent(searchQuery)}`; }}
              >
                <Search size={16} className="hp-search-icon" />
                <input
                  type="text"
                  className="hp-search-input"
                  placeholder="Search a skill (e.g. React, Figma, Python…)"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="hp-search-btn">
                  Search <ArrowRight size={14} />
                </button>
              </form>

              {/* CTAs */}
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to="/register" className="hp-cta-primary">
                  Get Started Free <ArrowRight size={16} />
                </Link>
                <Link to="/how-it-works" className="hp-cta-ghost">
                  <Play size={14} fill="currentColor" /> See How It Works
                </Link>
              </div>

              {/* trust chips */}
              <div className="hp-trust-row">
                <span><CheckCircle2 size={14} color="#34D399" /> Free peer exchanges</span>
                <span><CheckCircle2 size={14} color="#34D399" /> Verified reviews only</span>
                <span><CheckCircle2 size={14} color="#34D399" /> No credit card</span>
              </div>
            </div>

            {/* right — bento cards */}
            <div className="col-lg-6">
              <div className="hp-hero-bento">

                {/* main photo card */}
                <div className="hp-bento-photo">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                    alt="Peers collaborating"
                  />
                  <div className="hp-bento-photo-overlay">
                    <span>24,000+ learners worldwide</span>
                    <Globe size={14} />
                  </div>
                </div>

                {/* stat card */}
                <div className="hp-bento-stat">
                  <div className="hp-bento-stat-value">1,420</div>
                  <div className="hp-bento-stat-label">Live exchanges <br/>happening now</div>
                  <span className="hp-bento-live"><span className="sb-pulse-dot" /> Live</span>
                </div>

                {/* match card */}
                <div className="hp-bento-match">
                  <div className="hp-bento-match-row">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=peer1" alt="" className="hp-bento-avatar" />
                    <div>
                      <div className="hp-bento-match-skill">React</div>
                      <div className="hp-bento-match-sub">teaches</div>
                    </div>
                  </div>
                  <ArrowRightLeft size={16} style={{ color: '#6366F1', margin: '4px 0' }} />
                  <div className="hp-bento-match-row">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=peer2" alt="" className="hp-bento-avatar" />
                    <div>
                      <div className="hp-bento-match-skill">Figma</div>
                      <div className="hp-bento-match-sub">teaches</div>
                    </div>
                  </div>
                  <div className="hp-bento-match-score">94% match</div>
                </div>

                {/* rating card */}
                <div className="hp-bento-rating">
                  <div className="d-flex gap-1 mb-1">
                    {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="#FBBF24" color="#FBBF24" />)}
                  </div>
                  <div className="hp-bento-rating-num">4.9 / 5</div>
                  <div className="hp-bento-rating-label">from 3,200+ reviews</div>
                </div>

              </div>
            </div>
          </div>

          {/* stats strip */}
          <div className="hp-stats-strip">
            {STATS.map(s => (
              <div key={s.label} className="hp-stat-item">
                <div className="hp-stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="hp-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-light">
        <div className="container">
          <div className="hp-section-label">How It Works</div>
          <h2 className="hp-section-title">Three steps to your next skill</h2>
          <p className="hp-section-sub">No tuition fees. No algorithms you can't understand. Just reciprocal human learning.</p>

          <div className="row g-4 mt-2">
            {HOW_STEPS.map((step, i) => (
              <div key={i} className="col-md-4">
                <div className="hp-step-card" style={{ '--step-color': step.color, '--step-bg': step.bg }}>
                  <div className="hp-step-num">{step.num}</div>
                  <div className="hp-step-icon-wrap">
                    <step.icon size={22} />
                  </div>
                  <h5 className="hp-step-title">{step.title}</h5>
                  <p className="hp-step-body">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CATEGORIES
      ══════════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-white">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end mb-4">
            <div>
              <div className="hp-section-label">Browse Catalog</div>
              <h2 className="hp-section-title mb-0">Popular Skill Categories</h2>
            </div>
            <Link to="/skills" className="hp-link-more">View all <ArrowRight size={15} /></Link>
          </div>

          <div className="row g-3">
            {(categories.length ? categories.slice(0, 8) : Array(8).fill(null)).map((cat, i) => (
              <div key={cat?.id ?? i} className="col-6 col-md-4 col-lg-3">
                <Link
                  to={cat ? `/skills?category=${cat.id}` : '/skills'}
                  className="hp-cat-card text-decoration-none"
                  style={{ '--cat-hue': `${(i * 45) % 360}deg` }}
                >
                  <div className="hp-cat-icon">
                    <BookOpen size={18} />
                  </div>
                  <div className="hp-cat-name">{cat?.name ?? '...'}</div>
                  <div className="hp-cat-count">{cat?.skills?.length ?? '—'} skills</div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FEATURED MENTORS
      ══════════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-dark">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end mb-4">
            <div>
              <div className="hp-section-label" style={{ color: '#60A5FA' }}>Expert Peers</div>
              <h2 className="hp-section-title" style={{ color: '#fff' }}>Featured Mentors</h2>
            </div>
            <Link to="/mentors" className="hp-link-more" style={{ color: '#60A5FA' }}>Find more <ArrowRight size={15} /></Link>
          </div>
          {loading ? <LoadingSkeleton count={3} type="card" /> : (
            <div className="row g-4">
              {featuredMentors.map(m => (
                <div key={m.id} className="col-md-6 col-lg-4">
                  <UserCard user={m} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TRENDING SKILLS
      ══════════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-light">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end mb-4">
            <div>
              <div className="hp-section-label">High Demand</div>
              <h2 className="hp-section-title mb-0">Trending Skills</h2>
            </div>
            <Link to="/skills" className="hp-link-more">Explore all <ArrowRight size={15} /></Link>
          </div>
          {loading ? <LoadingSkeleton count={3} type="card" /> : (
            <div className="row g-4">
              {trendingSkills.map(sk => (
                <div key={sk.id} className="col-md-6 col-lg-4">
                  <SkillCard skill={sk} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-white">
        <div className="container">
          <div className="text-center mb-5">
            <div className="hp-section-label">Community Stories</div>
            <h2 className="hp-section-title">Loved by learners worldwide</h2>
          </div>
          <div className="row g-4">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="col-md-4">
                <div className="hp-testimonial">
                  <div className="d-flex gap-1 mb-3">
                    {[...Array(t.stars)].map((_, j) => <Star key={j} size={14} fill="#FBBF24" color="#FBBF24" />)}
                  </div>
                  <p className="hp-testimonial-text">{t.text}</p>
                  <div className="d-flex align-items-center gap-3 pt-3 mt-auto border-top">
                    <img src={t.avatar} alt={t.name} className="hp-testimonial-avatar" />
                    <div>
                      <div className="hp-testimonial-name">{t.name}</div>
                      <div className="hp-testimonial-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          WHY SKILLBRIDGE — feature grid
      ══════════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-light">
        <div className="container">
          <div className="text-center mb-5">
            <div className="hp-section-label">Why SkillBridge</div>
            <h2 className="hp-section-title">Built for real learning</h2>
          </div>
          <div className="row g-4">
            {[
              { icon: Zap,            color: '#3B82F6', title: 'Instant Matching',       body: 'Transparent compatibility scores based on 5 dimensions — no black-box algorithms.' },
              { icon: Shield,         color: '#10B981', title: 'Verified Reviews',        body: 'Reviews only unlock after a completed session. Every star is earned.' },
              { icon: MessageSquare,  color: '#8B5CF6', title: 'Built-in Chat',           body: 'Coordinate sessions, share resources, and stay in sync — all inside SkillBridge.' },
              { icon: Video,          color: '#F59E0B', title: '1-on-1 Video Sessions',  body: 'Jitsi Meet links generated automatically from your dashboard. Zero friction.' },
              { icon: Award,          color: '#EF4444', title: 'Skill Credentials',      body: 'Completed exchanges appear on your profile as proof of real, hands-on learning.' },
              { icon: Globe,          color: '#06B6D4', title: 'Global Community',       body: '40+ languages, 100+ countries. Find the perfect peer regardless of time zone.' },
            ].map((f, i) => (
              <div key={i} className="col-md-6 col-lg-4">
                <div className="hp-feature-card">
                  <div className="hp-feature-icon" style={{ background: `${f.color}18`, color: f.color }}>
                    <f.icon size={20} />
                  </div>
                  <h5 className="hp-feature-title">{f.title}</h5>
                  <p className="hp-feature-body">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FAQ
      ══════════════════════════════════════════════════════ */}
      <section className="hp-section hp-section-white">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="text-center mb-5">
            <div className="hp-section-label">FAQ</div>
            <h2 className="hp-section-title">Common questions</h2>
          </div>
          <div className="d-flex flex-column gap-2">
            {FAQS.map((faq, i) => (
              <div key={i} className="hp-faq-item">
                <button
                  className="hp-faq-q"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <span>{faq.q}</span>
                  {activeFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {activeFaq === i && <div className="hp-faq-a">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════════ */}
      <section className="hp-cta-banner">
        <div className="hp-cta-orb hp-cta-orb-1" aria-hidden="true" />
        <div className="hp-cta-orb hp-cta-orb-2" aria-hidden="true" />
        <div className="container text-center position-relative" style={{ zIndex: 1 }}>
          <h2 className="hp-cta-title">Ready to learn something new?</h2>
          <p className="hp-cta-sub">Join 24,000+ peers already exchanging skills on SkillBridge. It's free, fast, and genuinely useful.</p>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/register" className="hp-cta-primary hp-cta-primary--large">
              Create Free Account <ArrowRight size={16} />
            </Link>
            <Link to="/skills" className="hp-cta-ghost hp-cta-ghost--large">
              Browse Skills
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
