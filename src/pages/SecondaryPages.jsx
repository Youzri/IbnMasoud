import React from 'react';
import { Link } from 'react-router-dom';
import { COURSES, SCHOLARS, BLOG_POSTS, PRAYER_TIMES } from '../data/siteData';
import { TitleDivider } from '../components/Ornaments';

function PageBanner({ title, crumb }) {
  return (
    <section className="page-banner">
      <div className="container">
        <h1>{title}</h1>
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{crumb || title}</span>
        </div>
      </div>
    </section>
  );
}

export function CoursesPage({ style = 1 }) {
  return (
    <main>
      <PageBanner title={`Courses Style ${style}`} crumb="Courses" />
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
                </div>
                <div className="course-body">
                  <div className="course-rating-row">
                    <span className="category-pill">{course.category}</span>
                    <span className="price-pill">{course.price}</span>
                  </div>
                  <h3 className="course-title">
                    <Link to="/course-details">{course.title}</Link>
                  </h3>
                  <Link to="/course-details" className="IbnMasud-btn green_btn">
                    START NOW
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function InstructorsPage() {
  return (
    <main>
      <PageBanner title="Islamic Scholars" crumb="Instructors" />
      <section className="section-padding">
        <div className="container">
          <div className="scholars-grid">
            {SCHOLARS.map((s) => (
              <div key={s.id} className="scholar-card">
                <div className="scholar-avatar-ring">
                  <img src={s.image} alt={s.name} />
                </div>
                <h3>{s.name}</h3>
                <div className="scholar-role">{s.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function BlogPage() {
  return (
    <main>
      <PageBanner title="Latest News & Blog" crumb="Blog" />
      <section className="section-padding">
        <div className="container">
          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-thumb-frame">
                  <div className="blog-thumb-inner">
                    <img src={post.image} alt={post.title} />
                    <span className="blog-cat-pill">{post.category}</span>
                  </div>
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
    </main>
  );
}

export function ContactPage() {
  return (
    <main>
      <PageBanner title="Contact Us" crumb="Contact" />
      <section className="section-padding">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="prayer-table-card">
            <h2 style={{ marginBottom: 18 }}>Send Us A Message</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for contacting Ibn Masud Quran Academy!');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <input
                type="text"
                placeholder="Your Full Name"
                required
                className="newsletter-input"
                style={{ margin: 0, background: '#f4f6f9' }}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                className="newsletter-input"
                style={{ margin: 0, background: '#f4f6f9' }}
              />
              <textarea
                rows={4}
                placeholder="How can we help you?"
                required
                style={{
                  width: '100%',
                  borderRadius: 6,
                  border: 'none',
                  background: '#f4f6f9',
                  padding: 16,
                  fontFamily: 'Lexend, sans-serif',
                }}
              />
              <button type="submit" className="IbnMasud-btn green_btn">
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export function GenericPage({ title, description }) {
  return (
    <main>
      <PageBanner title={title} />
      <section className="section-padding">
        <div className="container" style={{ maxWidth: 840 }}>
          <div className="prayer-table-card">
            <h2 style={{ marginBottom: 14 }}>{title}</h2>
            <p style={{ marginBottom: 24 }}>
              {description ||
                'Explore our Islamic center programs, live Quran classes, community events, and educational resources.'}
            </p>
            <h3 style={{ marginBottom: 12 }}>Daily Prayer Schedule</h3>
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
            <div style={{ marginTop: 28 }}>
              <Link to="/" className="IbnMasud-btn green_btn">
                BACK TO HOME
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
