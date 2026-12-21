import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  BookOpen,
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
import { TitleDivider } from '../components/Ornaments';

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

  useEffect(() => {
    const els = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
          <div className="hero-content-grid" key={slide.id}>
            <div>
              <span className="hero-badge hero-anim-badge">{slide.badge}</span>
              <h1 className="hero-title hero-anim-title">{slide.title}</h1>
              <p className="hero-subtitle hero-anim-subtitle">{slide.subtitle}</p>
              <Link to={slide.ctaTo} className="IbnMasud-btn yellow_btn hero-anim-cta">
                {slide.ctaLabel}
              </Link>
            </div>

            <div className="hero-visual hero-anim-visual">
              <div className="hero-real-frame">
                <img
                  src={slide.shapeImage}
                  alt=""
                  aria-hidden="true"
                  className="hero-shape-img"
                />
                <img
                  src={slide.personImage}
                  alt="Islamic Slider"
                  className="hero-person-cutout"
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
            <img src="/assets/img/icons/arrow-left.svg" alt="Previous" width="20" height="20" />
          </button>
          <button
            type="button"
            className="slider-arrow-btn"
            aria-label="Next slide"
            onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
          >
            <img src="/assets/img/icons/arrow-right.svg" alt="Next" width="20" height="20" />
          </button>
        </div>

        <div className="hero-wave-bottom">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ width: '100%', height: 'clamp(36px, 5.5vw, 76px)', display: 'block' }}
          >
            <path
              d="M0,42 C180,82 360,2 540,42 C720,82 900,2 1080,42 C1260,82 1350,24 1440,36 L1440,80 L0,80 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* 2. About Us & Quran Audio Player */}
      <section className="section-padding reveal-on-scroll">
        <div className="container">
          <div className="about-grid">
            <div className="quran-player-card">
              <span className="quran-badge">
                <BookOpen size={14} /> HOLY QURAN RECITATION
              </span>
              <h3>Listen To Quran Audio</h3>
              <img
                src="/assets/img/bismillah.svg"
                alt="Bismillah"
                style={{ height: 54, width: 'auto', margin: '10px auto 14px' }}
              />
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
              <Link to="/contact" className="IbnMasud-btn green_btn">
                ASK ABOUT ISLAM
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Five Pillars of Islam */}
      <section className="section-padding reveal-on-scroll" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-heading text-center">
            <span className="eyebrow">PILLAR OF ISLAM</span>
            <h2>Five Pillars of Islam</h2>
            <TitleDivider />
          </div>

          <div className="pillars-grid">
            {PILLARS.map((pillar) => (
              <div key={pillar.id} className="pillar-real-card">
                <svg
                  className="pillar-shape-bg"
                  viewBox="0 0 288 439"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M140.404 3.96811C136.76 10.4344 128.446 18.3484 120.506 22.8844C117.05 24.9112 106.867 29.6402 97.8995 33.4042C79.0295 41.4147 71.3695 45.7577 64.4567 52.417C58.8518 58.0147 53.6205 67.7624 51.939 76.2555L50.818 81.8531L41.9436 82.2392C35.0308 82.5287 32.0415 83.1078 28.9588 84.845C18.4029 90.4427 12.4243 100.094 12.4243 111.482C12.4243 115.15 12.7045 119.3 13.0782 120.651C13.6387 122.871 13.1716 123.353 7.00616 126.442L0.280247 129.82L0 286.458L0.00401393 438.175L143.673 438.174L212.801 438.175H287.253V410.379C286.879 392.525 286.599 322.168 286.599 254.127V130.302L283.142 128.082C281.181 126.828 278.098 125.283 276.136 124.608C272.773 123.45 272.773 123.45 273.707 119.879C274.268 117.949 274.455 113.509 274.268 110.035C273.707 101.928 270.438 95.2683 264.179 89.4776C258.014 83.7834 252.315 81.7566 243.161 82.2392C236.248 82.5287 236.061 82.4322 235.594 80.1159C232.698 66.4113 229.428 59.945 221.768 52.3205C214.762 45.3717 207.663 41.2217 191.128 34.3694C161.235 22.0158 153.575 16.4181 144.14 0.59021C143.393 -0.664444 142.739 -0.0853877 140.404 3.96811ZM157.592 23.0775C164.692 28.0961 172.165 31.86 186.364 37.7473C204.487 45.1787 212.427 49.8112 218.873 56.4706C225.598 63.3229 228.401 69.0171 230.456 79.8264L231.951 87.8369L240.825 87.1613C248.765 86.6788 250.354 86.8718 254.37 88.7055C266.514 94.3032 272.493 107.815 268.476 120.554C267.635 123.16 266.982 125.766 266.982 126.249C266.982 126.828 269.037 127.696 271.465 128.372C273.988 128.951 277.351 130.302 278.939 131.267L281.928 133.197V285.686V438.175H212.801H178.237L143.673 438.174L5.4181 438.175V285.107V132.136L9.43496 130.302C11.5835 129.337 14.9465 128.179 16.9082 127.889C19.7107 127.31 20.3646 126.828 19.8041 125.573C19.4304 124.704 18.5897 121.809 17.8424 119.203C14.386 106.56 21.2987 92.8555 33.6296 88.2229C36.7123 87.0648 39.6082 86.8718 46.1473 87.2578L54.6481 87.8369L56.1427 80.0194C59.7859 61.0066 68.1933 51.645 90.6131 41.9938C115.835 31.1844 120.599 28.8681 126.578 24.8146C130.128 22.4984 135.266 17.9623 138.068 14.7774L143.206 8.98672L147.783 14.1984C150.212 17.0937 154.696 21.0507 157.592 23.0775Z"
                    fill={`url(#pillar-grad-${pillar.id})`}
                  />
                  <defs>
                    <linearGradient
                      id={`pillar-grad-${pillar.id}`}
                      x1="144"
                      y1="439"
                      x2="144"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#ccb687" />
                      <stop offset="1" stopColor="#820004" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="pillar-real-inner">
                  <img src={pillar.image} alt={pillar.name} className="pillar-img" />
                  <h3 className="pillar-title">{pillar.name}</h3>
                  <p className="pillar-subtitle">{pillar.subtitle}</p>
                </div>
                <div className="pillar-real-footer">{pillar.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section className="section-padding services-section reveal-on-scroll">
        <div className="services-scrim" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-heading text-center dark-green">
            <span className="eyebrow">OUR SERVICES</span>
            <h2>What We Provide For You</h2>
            <TitleDivider />
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <div key={service.id} className="service-card">
                <div className="icon-crescent-badge">
                  <img
                    src={service.icon}
                    alt={service.title}
                    style={{ width: 34, height: 34, objectFit: 'contain' }}
                  />
                </div>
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
      <section className="section-padding reveal-on-scroll">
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
                        <Star key={idx} size={14} fill="#d4a017" stroke="#d4a017" />
                      ))}
                    </div>
                    <span className="price-pill">{course.price}</span>
                  </div>

                  <h3 className="course-title">
                    <Link to="/course-details">{course.title}</Link>
                  </h3>

                  <div className="course-meta">
                    <span>
                      <Users size={14} color="#820004" /> {course.students}
                    </span>
                    <span>
                      <Clock size={14} color="#820004" /> {course.duration}
                    </span>
                  </div>

                  <div className="course-actions">
                    <Link to="/course-details" className="IbnMasud-btn green_border_btn">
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
            <Link to="/courses" className="IbnMasud-btn green_btn">
              BROWSE ALL CATEGORIES COURSES
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Today's Prayer Time */}
      <section className="section-padding prayer-section reveal-on-scroll">
        <div className="container">
          <div className="prayer-grid">
            <div className="prayer-real-media">
              <img
                src="/assets/img/prayer_img.png"
                alt="Quran learning in mosque"
                className="prayer-real-img"
              />
              <button
                type="button"
                className="prayer-play-btn prayer-play-overlay"
                aria-label="Play prayer video"
                onClick={() => setVideoOpen(true)}
              >
                <Play size={26} fill="#ccb687" stroke="#ccb687" />
              </button>
            </div>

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
      <section className="section-padding reveal-on-scroll">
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
            <Link to="/instructors" className="IbnMasud-btn green_btn">
              VIEW ALL TEACHERS
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Stats Counter */}
      <section className="stats-section reveal-on-scroll">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((stat) => (
              <div key={stat.id} className="stat-card">
                <div className="stat-icon-circle">
                  <img
                    src={stat.icon}
                    alt={stat.label}
                    style={{ width: 34, height: 34, objectFit: 'contain' }}
                  />
                </div>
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
      <section className="section-padding testimonials-section reveal-on-scroll">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="testimonial-grid">
            <div className="testimonial-real-media">
              <img
                src={review.photo}
                alt={review.name}
                className="testimonial-real-img"
              />
              <div className="testimonial-nav testimonial-nav-overlay">
                <button
                  type="button"
                  className="slider-arrow-btn"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setReviewIdx((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                >
                  <img src="/assets/img/icons/arrow-left.svg" alt="Previous" width="18" height="18" />
                </button>
                <button
                  type="button"
                  className="slider-arrow-btn"
                  aria-label="Next testimonial"
                  onClick={() => setReviewIdx((p) => (p + 1) % TESTIMONIALS.length)}
                >
                  <img src="/assets/img/icons/arrow-right.svg" alt="Next" width="18" height="18" />
                </button>
              </div>
            </div>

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
                    fill={idx < review.rating ? '#d4a017' : 'none'}
                    stroke="#d4a017"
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
      <section className="section-padding reveal-on-scroll">
        <div className="container">
          <div className="blog-header-row">
            <div className="section-heading" style={{ marginBottom: 0 }}>
              <span className="eyebrow">LATEST NEWS</span>
              <h2>Latest News From The Blog</h2>
              <TitleDivider />
            </div>
            <Link to="/blog" className="IbnMasud-btn green_btn">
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
