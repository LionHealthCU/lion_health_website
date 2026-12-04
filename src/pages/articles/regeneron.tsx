import React from 'react';

export const RegeneronVisit: React.FC = () => {
  return (
    <div className="page">
      <article style={{
        maxWidth: '850px',
        margin: '0 auto',
        padding: 'var(--space-12) var(--space-6)'
      }}>

            <header style={{
        marginBottom: '2rem'
        }}>

        {/* Publication and Category */}
        <p style={{
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: 'var(--teal)',
            margin: '0 0 1rem'
        }}>
            The Mane Frame / Industry & Research
        </p>

        {/* Article Title */}
        <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 'var(--weight-bold)',
            color: 'var(--navy)',
            lineHeight: '1.15',
            letterSpacing: '-0.03em',
            margin: '0 0 1.25rem'
        }}>
            Beyond the Classroom: LionHealth Visits Regeneron
        </h1>

        {/* Article Subtitle */}
        <p style={{
            fontSize: '1.3rem',
            lineHeight: '1.6',
            color: 'var(--navy)',
            opacity: 0.8,
            margin: '0 0 1.75rem'
        }}>
            LionHealth members explore biotechnology research,
            industry careers, and early professional opportunities
            at Regeneron's Tarrytown campus.
        </p>

        {/* Author Byline */}
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem'
        }}>
            <p style={{
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--teal)',
            margin: 0
            }}>
            By Heera Santhosh
            </p>

            <p style={{
            fontSize: '0.95rem',
            fontStyle: 'italic',
            color: 'var(--navy)',
            opacity: 0.75,
            margin: 0
            }}>
            Editor in Chief
            </p>

            <time
            dateTime="2026-12-02"
            style={{
                fontSize: '0.85rem',
                color: 'var(--navy)',
                opacity: 0.6,
                marginTop: '0.5rem'
            }}
            >
            December 2, 2026
            </time>
        </div>

        </header>

        <hr style={{
        border: 'none',
        borderTop: '1px solid rgba(58, 101, 117, 0.2)',
        margin: '0 0 2rem'
        }} />

        <img
            src="/assets/IMG_3390.jpeg"
            alt="LionHealth's visit to Regeneron"
            style={{
                width: '100%',
                display: 'block',
                borderRadius: 'var(--radius-xl)',
                margin: '0 0 2rem'
            }}
            />
        <div className="article-body">
          <p>   LionHealth recently had the opportunity to visit Regeneron's Tarrytown campus, offering members a
firsthand look at the research, people, and processes behind one of the leading biotechnology companies.

</p>

          <p>   The visit came together through a connection with Lyla Prasad, a Columbia junior currently completing a
co-op at Regeneron. Through Lyla, LionHealth connected with the company's university relations team to
organize an experience centered on exploring laboratory operations, learning about early-career
opportunities, and engaging directly with industry professionals.

</p>

          <p>   The day began with a tour of Regeneron's Process and Product Manufacturing Development (PMPD)
laboratories, led by David Streitman, Process Development Engineer III. Members explored the company's newly constructed PMPD facilities, gaining a closer look at the laboratory environments and
day-to-day work involved in biotechnology development. Streit's enthusiasm and willingness to answer
questions made the tour a particular highlight.

</p>

            <p>   Following the tour, Kayla Heber from Regeneron's HR team led an information session on internship and
co-op opportunities, offering students insight into potential pathways into the biotechnology industry.
Lyla also shared her experience as a Columbia student working at Regeneron, providing a relatable
perspective on transitioning from academic coursework to industry research.

</p>

            <p>   Beyond the laboratories, members witnessed the ongoing expansion of Regeneron's Tarrytown campus,
reflecting the scale and continued growth of the company's research operations.

</p>

            <p>   For LionHealth, the visit reinforced an important part of its mission: connecting students' interests in
biomedical innovation with the people and careers advancing healthcare beyond the classroom. From
laboratory research to human resources and organizational operations, members gained exposure to the
diverse roles that contribute to biotechnology.

</p>

        <p>   The experience also opened doors for continued mentorship and professional connections. Regeneron
representatives generously shared their contact information, encouraging members to reach out with
questions throughout the internship and co-op application process.

</p>
        <p>   LionHealth hopes to build on this relationship through future visits and collaborations, continuing to
create opportunities for members to explore the many ways they can contribute to the future of healthcare.

</p>
        </div>
      </article>
    </div>
  );
};