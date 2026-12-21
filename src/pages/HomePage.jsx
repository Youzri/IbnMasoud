import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  BookOpen,
  MonitorPlay,
  Library,
  GraduationCap,
  Landmark,
  HeartHandshake,
  Star,
  Users,
  Clock,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  HERO_SLIDES,
  QURAN_TRACKS,
  PILLARS,
  SERVICES,
  COURSES,
  PRAYER_TIMES,
  SCHOLARS,
  STATS,
  TESTIMONIALS,
  BLOG_POSTS,
} from '../data/siteData';
import { TitleDivider, EightPointStarFrame, QuatrefoilFrame } from '../components/Ornaments';

function renderServiceIcon(type) {
  switch (type) {
    case 'online-courses':
      return <MonitorPlay size={28} />;
    case 'live-classes':
      return <Users size={28} />;
    case 'online-library':
      return <Library size={28} />;
    case 'quran-learning':
      return <BookOpen size={28} />;
    case 'islamic-history':
      return <Landmark size={28} />;
    case 'islamic-culture':
    default:
      return <HeartHandshake size={28} />;
  }
}

function renderStatIcon(type) {
  switch (type) {
    case 'courses':
      return <MonitorPlay size={30} />;
    case 'tutors':
      return <Users size={30} />;
    case 'students':
    default:
      return <GraduationCap size={30} />;
  }
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);

  const slide = HERO_SLIDES[slideIdx];
  const track = QURAN_TRACKS[trackIdx];
  const review = TESTIMONIALS[reviewIdx];

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= track.duration) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, track.duration]);

  const changeTrack = (dir) => {
    setIsPlaying(false);
    setElapsed(0);
    setTrackIdx((prev) => (prev + dir + QURAN_TRACKS.length) % QURAN_TRACKS.length);
  };

  return (
    <main>
      {/* 1. Hero Slider */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${slide.bgImage})` }}
      >
        <div className="hero-scrim" />
        <div className="container">
          <div className="hero-content-grid">
            <div>
              <span className="hero-badge">{slide.badge}</span>
              <h1 className="hero-title">{slide.title}</h1>
              <p className="hero-subtitle">{slide.subtitle}</p>
              <Link to={slide.ctaTo} className="mihrab-btn yellow_btn">
                {slide.ctaLabel}
              </Link>
            </div>

            <div className="hero-visual">
              <div className="hero-star-frame">
                <svg className="hero-star-svg" viewBox="0 0 400 400" aria-hidden="true">
                  <rect
                    x="52"
                    y="52"
                    width="296"
                    height="296"
                    rx="14"
                    fill="none"
                    stroke="rgba(245, 197, 11, 0.55)"
                    strokeWidth="2"
                  />
                  <rect
                    x="52"
                    y="52"
                    width="296"
                    height="296"
                    rx="14"
                    fill="none"
                    stroke="rgba(245, 197, 11, 0.55)"
                    strokeWidth="2"
                    transform="rotate(45 200 200)"
                  />
                </svg>
                <img
                  src={slide.personImage}
                  alt="Muslim man making dua"
                  className="hero-person-img"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hero-controls">
          <button
            type="button"
            className="slider-arrow-btn"
            aria-label="Previous slide"
            onClick={() =>
              setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            className="slider-arrow-btn"
            aria-label="Next slide"
            onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
          >
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="hero-wave-bottom">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ width: '100%', height: 74, display: 'block' }}>
            <path
              d="M0,45 C160,90 320,0 480,45 C640,90 800,0 960,45 C1120,90 1280,10 1440,55 L1440,90 L0,90 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* 2. About Us & Quran Audio Player */}
      <section className="section-padding">
        <div className="container">
          <div className="about-grid">
            <div className="quran-player-card">
              <span className="quran-badge">
                <BookOpen size={14} /> HOLY QURAN RECITATION
              </span>
              <h3>Listen To Quran Audio</h3>
              <div className="bismillah-arabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
              <div className="surah-label">{track.title}</div>

              <div className="audio-scrubber-row">
                <span>{formatTime(elapsed)}</span>
                <input
                  type="range"
                  className="audio-range"
                  min={0}
                  max={track.duration}
                  value={elapsed}
                  onChange={(e) => setElapsed(Number(e.target.value))}
                  aria-label="Audio progress"
                />
                <span>{track.durationLabel}</span>
              </div>

              <div className="audio-controls">
                <button
                  type="button"
                  className="audio-ctrl-btn"
                  aria-label="Previous Surah"
                  onClick={() => changeTrack(-1)}
                >
                  <SkipBack size={18} />
                </button>
                <button
                  type="button"
                  className="audio-ctrl-btn"
                  aria-label={isPlaying ? 'Pause Quran' : 'Play Quran'}
                  onClick={() => setIsPlaying((p) => !p)}
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button
                  type="button"
                  className="audio-ctrl-btn"
                  aria-label="Next Surah"
                  onClick={() => changeTrack(1)}
                >
                  <SkipForward size={18} />
                </button>
              </div>
            </div>

            <div>
              <div className="section-heading" style={{ marginBottom: 24 }}>
                <span className="eyebrow">ABOUT US</span>
                <h2>The Jamia is the Most Popular Islamic Center</h2>
                <TitleDivider />
              </div>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed
                odio at scelerisque. Sed nec felis pellentesque, lacinia dui sed, ultricies sapien.
                Pellentesque orci lectus, consectetur vel sollicitudin sed, dignissim eu nisl. Donec
                id elementum ex.
              </p>
              <p style={{ marginBottom: 28 }}>
                Consectetur adipisicing elit sed eiusmod tempor ncid parrot withdrew less a darn
                overheard foolish ran forwards. Labore et dolore magna aliqua enim ad minim.
              </p>
              <Link to="/contact" className="mihrab-btn green_btn">
                ASK ABOUT ISLAM
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Five Pillars of Islam */}
      <section className="section-padding" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-heading text-center">
            <span className="eyebrow">PILLAR OF ISLAM</span>
            <h2>Five Pillars of Islam</h2>
            <TitleDivider />
          </div>

          <div className="pillars-grid">
            {PILLARS.map((pillar) => (
              <div key={pillar.id} className="pillar-card">
                <div className="pillar-arch-wrap">
                  <img src={pillar.image} alt={pillar.name} className="pillar-img" />
                  <h3 className="pillar-title">{pillar.name}</h3>
                  <p className="pillar-subtitle">{pillar.subtitle}</p>
                  <div className="pillar-footer">{pillar.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section className="section-padding services-section">
        <div className="container">
          <div className="section-heading text-center dark-green">
            <span className="eyebrow">OUR SERVICES</span>
            <h2>What We Provide For You</h2>
            <TitleDivider />
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <div key={service.id} className="service-card">
                <div className="icon-crescent-badge">{renderServiceIcon(service.icon)}</div>
                <h3>
                  <Link to="/service-details">{service.title}</Link>
                </h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Popular Courses */}
      <section className="section-padding">
        <div className="container">
          <div className="section-heading text-center">
            <span className="eyebrow">OUR COURSES</span>
            <h2>Explore Our Popular Courses</h2>
            <TitleDivider />
          </div>

          <div className="courses-grid">
            {COURSES.map((course) => (
              <article key={course.id} className="course-card">
                <div className="course-thumb">
                  <img src={course.image} alt={course.title} className="course-cover" />
                  <Link to="/instructor-details" className="course-author-overlay">
                    <img src={course.avatar} alt={course.author} />
                    <span>{course.author}</span>
                  </Link>
                </div>

                <div className="course-body">
                  <div className="course-rating-row">
                    <div className="stars-row" aria-label="5 out of 5 stars">
                      {Array.from({ length: course.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#FF9C00" stroke="#FF9C00" />
                      ))}
                    </div>
                    <span className="price-pill">{course.price}</span>
                  </div>

                  <h3 className="course-title">
                    <Link to="/course-details">{course.title}</Link>
                  </h3>

                  <div className="course-meta">
                    <span>
                      <Users size={14} color="#1D8E5A" /> {course.students}
                    </span>
                    <span>
                      <Clock size={14} color="#1D8E5A" /> {course.duration}
                    </span>
                  </div>

                  <div className="course-actions">
                    <Link to="/course-details" className="mihrab-btn green_border_btn">
                      START NOW
                    </Link>
                    <Link to="/courses" className="category-pill">
                      {course.category}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/courses" className="mihrab-btn green_btn">
              BROWSE ALL CATEGORIES COURSES
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Today's Prayer Time */}
      <section className="section-padding prayer-section">
        <div className="container">
          <div className="prayer-grid">
            <EightPointStarFrame>
              <img
                src="/assets/img/prayer-learning.jpg"
                alt="Quran learning in mosque"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <button
                type="button"
                className="prayer-play-btn"
                aria-label="Play prayer video"
                onClick={() => setVideoOpen(true)}
              >
                <Play size={26} fill="#F5C50B" stroke="#F5C50B" />
              </button>
            </EightPointStarFrame>

            <div>
              <div className="section-heading" style={{ marginBottom: 26 }}>
                <span className="eyebrow">PRAYER TIME</span>
                <h2>Today&apos;s Prayer Time</h2>
                <TitleDivider />
              </div>

              <div className="prayer-table-card">
                <h3>Prayer Times</h3>
                <table className="prayer-table">
                  <thead>
                    <tr>
                      <th>Salat</th>
                      <th>Azan</th>
                      <th>Iqamah</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRAYER_TIMES.map((row) => (
                      <tr key={row.salat}>
                        <td>{row.salat}</td>
                        <td>{row.azan}</td>
                        <td>{row.iqamah}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Islamic Scholars */}
      <section className="section-padding">
        <div className="container">
          <div className="section-heading text-center">
            <span className="eyebrow">ISLAMIC SCHOLARS</span>
            <h2>Meet Our Islamic Scholars</h2>
            <TitleDivider />
          </div>

          <div className="scholars-grid">
            {SCHOLARS.map((scholar) => (
              <div key={scholar.id} className="scholar-card">
                <div className="scholar-avatar-ring">
                  <img src={scholar.image} alt={scholar.name} />
                </div>
                <h3>
                  <Link to="/instructor-details">{scholar.name}</Link>
                </h3>
                <div className="scholar-role">{scholar.role}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link to="/instructors" className="mihrab-btn green_btn">
              VIEW ALL TEACHERS
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Stats Counter */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((stat) => (
              <div key={stat.id} className="stat-card">
                <div className="stat-icon-circle">{renderStatIcon(stat.icon)}</div>
                <div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="section-padding testimonials-section">
        <div className="container">
          <div className="testimonial-grid">
            <QuatrefoilFrame imageSrc={review.photo}>
              <div className="testimonial-nav">
                <button
                  type="button"
                  className="slider-arrow-btn"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setReviewIdx((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  className="slider-arrow-btn"
                  aria-label="Next testimonial"
                  onClick={() => setReviewIdx((p) => (p + 1) % TESTIMONIALS.length)}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </QuatrefoilFrame>

            <div>
              <div className="section-heading light" style={{ marginBottom: 24 }}>
                <span className="eyebrow">TESTIMONIALS</span>
                <h2>What Our Students Say</h2>
                <TitleDivider white />
              </div>

              <div className="testimonial-stars-pill" aria-label="Student rating">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={16}
                    fill={idx < review.rating ? '#FF9C00' : 'none'}
                    stroke="#FF9C00"
                  />
                ))}
              </div>

              <p className="testimonial-quote">&ldquo;{review.quote}&rdquo;</p>

              <div className="testimonial-author">
                <img src={review.avatar} alt={review.name} />
                <div>
                  <div className="testimonial-author-name">{review.name}</div>
                  <div className="testimonial-author-role">{review.role}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Latest News From The Blog */}
      <section className="section-padding">
        <div className="container">
          <div className="blog-header-row">
            <div className="section-heading" style={{ marginBottom: 0 }}>
              <span className="eyebrow">LATEST NEWS</span>
              <h2>Latest News From The Blog</h2>
              <TitleDivider />
            </div>
            <Link to="/blog" className="mihrab-btn green_btn">
              BROWSE ALL
            </Link>
          </div>

          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-thumb-frame">
                  <div className="blog-thumb-inner">
                    <img src={post.image} alt={post.title} />
                    <span className="blog-cat-pill">{post.category}</span>
                  </div>
                </div>

                <div className="blog-meta">
                  <span>
                    <Clock size={14} /> {post.date}
                  </span>
                  <span>
                    <MessageCircle size={14} /> {post.comments}
                  </span>
                </div>

                <h3 className="blog-title">
                  <Link to="/blog-details">{post.title}</Link>
                </h3>

                <Link to="/blog-details" className="blog-read-more">
                  Read More
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Prayer Video Modal */}
      {videoOpen && (
        <div className="video-modal-backdrop" onClick={() => setVideoOpen(false)}>
          <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="circle-close-btn video-modal-close"
              aria-label="Close video"
              onClick={() => setVideoOpen(false)}
            >
              <X size={18} />
            </button>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/bFzzovAxqDo?autoplay=1&rel=0"
              title="Prayer Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
              style={{ border: 'none' }}
            />
          </div>
        </div>
      )}
    </main>
  );
}
