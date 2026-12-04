import React from 'react';

export const MeetThePresidents: React.FC = () => {
  return (
    <div className="page">
      <article className="magazine-article">

        {/* Article Header */}
        <div className="article-header">

          <p style={{
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: 'var(--teal)',
            margin: '0 0 1rem'
          }}>
            The Mane Frame / People & Community
          </p>

          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 'var(--weight-bold)',
            color: 'var(--navy)',
            lineHeight: '1.15',
            letterSpacing: '-0.03em',
            margin: '0 0 1.25rem'
          }}>
            Engineering to Heal: Meet LionHealth’s
            Co-Presidents, Rosie Moon and Harjaisal Brar
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '1.3rem',
            lineHeight: '1.6',
            color: 'var(--navy)',
            opacity: 0.8,
            margin: '0 0 1.75rem'
          }}>
            At Columbia’s first project-based biomedical
            engineering club, innovation begins with people.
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
              Editor-in-Chief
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

        </div>

        <hr style={{
          border: 'none',
          borderTop: '1px solid rgba(58, 101, 117, 0.2)',
          margin: '0 0 2rem'
        }} />

        <div className="interviewee-grid">

  <figure className="interviewee">
    <img
      src="/assets/headshots/Rosie.JPG"
      alt="Rosie Moon"
    />

    <figcaption>
      <strong>Rosie Moon</strong>
      <span>Co-President, LionHealth</span>
    </figcaption>
  </figure>

  <figure className="interviewee">
    <img
      src="/assets/headshots/Harjaisal.jpg"
      alt="Harjaisal Brar"
    />

    <figcaption>
      <strong>Harjaisal Brar</strong>
      <span>Co-President, LionHealth</span>
    </figcaption>
  </figure>

</div>

        {/* Article Body */}
        <div className="article-body">

          <p>
            When we think about biomedical engineering, it’s easy
            to picture sophisticated medical devices, complex
            circuitry, and cutting-edge technology. But for
            LionHealth, Columbia’s first project-based biomedical
            engineering club, the work begins somewhere simpler:
            with people who want to make a difference.
          </p>

          <p>
            Founded in early 2025 by Andre Perez and Caroline
            Schleif, LionHealth brings together students from
            different academic backgrounds to design and develop
            medical technologies that address unmet healthcare
            needs. Guided by the mission of “engineering to heal,”
            the organization is as much about building a community
            of curious, compassionate students as it is about
            building devices.
          </p>

          <p>
            At the center of that mission are this year’s
            co-presidents Rosie Moon and Harjaisal Brar, whose
            different experiences with LionHealth have shaped a
            shared vision for its future. As the club continues
            to grow, the two are working to establish not only
            what LionHealth creates, but also the kind of
            community it becomes.
          </p>

          <h2>Finding a Place in LionHealth</h2>

          <p>
            For Rosie, what initially drew her to LionHealth
            wasn't necessarily the engineering. It was the people.
          </p>

          <blockquote>
            “When I first joined LionHealth, I didn’t know a thing
            about medical devices,” she recalls. “But I immediately
            loved the people in this club. I felt so welcomed by
            everyone from the get-go that I stuck with it.”
          </blockquote>

          <p>
            That experience has stayed with her as she has stepped
            into leadership. Having found a community that welcomed
            her regardless of her technical background, Rosie hopes
            to extend that same sense of belonging to every new
            member.
          </p>

          <p>
            Harjaisal’s journey, meanwhile, began alongside the club
            itself. Joining in early 2025, he served as one of
            LionHealth’s first hardware leads before becoming
            co-president. He has watched the organization evolve
            from its first club fair to navigating Columbia’s
            competitive club recognition process, developing its
            first devices, and welcoming a growing membership.
          </p>

          <blockquote>
            “It has been an awesome experience to see our club
            transform,” he shares.
          </blockquote>

          <p>
            But with that growth has come a shift in perspective.
            While his early involvement centered on building devices,
            Harjaisal now finds himself thinking about how to build
            something that lasts beyond any individual project or
            leadership team.
          </p>

          <p>
            Since becoming co-president, he has focused on developing
            a sustainable organizational structure, creating
            educational resources for new members, and establishing
            thorough documentation for LionHealth’s projects. These
            efforts are intended to make the club's work more
            accessible, both to future Columbia students and to the
            people who may one day rely on its technologies.
          </p>

          <p>
            For Harjaisal, the goal is not simply to create a device
            that works today. It is to ensure that future students
            can understand, repair, and improve that device for
            years to come.
          </p>

          <h2>More Than a Project Team</h2>

          <p>
            Although Rosie and Harjaisal came to LionHealth with
            different experiences, they share a belief that the
            club's greatest strength lies in its community.
          </p>

          <p>
            Rosie is especially passionate about making LionHealth
            a place where students feel comfortable exploring
            something new, even if they have no prior engineering
            experience.
          </p>

          <blockquote>
            “We emphasize that members don’t have to be engineers
            to join project teams,” she explains. “I’d like for
            members to feel like they belong in this community
            that we are building.”
          </blockquote>

          <p>
            And for her, that sense of belonging should extend well
            beyond project meetings. She hopes members leave
            LionHealth with more than technical skills or a finished
            device. Ideally, they'll also find friendships that
            carry them through their four years at Columbia,
            including people they can turn to when classes get
            difficult or campus life feels overwhelming.
          </p>

          <p>
            Harjaisal sees that same spirit of community as
            essential to the engineering process itself.
          </p>

          <blockquote>
            “The concept of the ‘lone inventor’ is assuredly a myth,”
            he says, challenging the familiar image of a single
            brilliant mind working in isolation.
          </blockquote>

          <p>
            In his experience, meaningful innovation depends on
            people with different perspectives coming together,
            questioning assumptions, and challenging one another
            to think differently.
          </p>

          <p>
            He points out that many medical instruments still used
            today were developed generations ago, with relatively
            few changes to improve patient outcomes or the
            experiences of clinicians. Rethinking these technologies
            requires creativity, and creativity, he believes,
            thrives when people bring different backgrounds and
            life experiences to the table.
          </p>

          <blockquote>
            “Bringing together people with diverse life experiences
            enables us to propose the broadest and most
            unconventional ideas,” he explains.
          </blockquote>

          <h2>What Does It Mean to Engineer to Heal?</h2>

          <p>
            For an organization centered on biomedical innovation,
            building a functional medical device is only part of
            the challenge. The larger question is whether that
            device can meaningfully improve someone's life.
          </p>

          <p>
            Rosie returns to LionHealth's mission when describing
            what successful innovation looks like to her.
          </p>

          <blockquote>
            “It means building affordable devices that can reach
            patients without discrimination,” she says. “Current
            medical devices are costly and inaccessible to many,
            and our goal and mission is engineering to heal.”
          </blockquote>

          <p>
            Her answer reflects an important distinction: a
            technology's value isn't determined solely by how
            advanced it is, but also by who can actually benefit
            from it.
          </p>

          <p>
            Harjaisal approaches that same question through the
            lens of sustainability and patient-centered design.
            He hopes to develop a curriculum that teaches members
            not only how to build medical devices, but also how
            to place patients and users at the center of every
            design decision.
          </p>

          <p>
            He is equally focused on making project documentation
            accessible so that devices can be maintained, repaired,
            and improved rather than abandoned when their original
            student developers graduate.
          </p>

          <p>
            Together, these priorities offer a broader understanding
            of LionHealth's mission. Engineering to heal means
            considering affordability, accessibility, usability,
            and long-term impact alongside technical performance.
          </p>

          <p>
            It means asking not just <em>Can we build this?</em> but{' '}
            <em>
              Who are we building it for, and will it truly help them?
            </em>
          </p>

          <p>
            It's a philosophy that makes LionHealth's openness to
            students beyond engineering especially meaningful.
            Different perspectives aren't simply welcomed for the
            sake of inclusion; they can fundamentally change the
            kinds of problems a team identifies and the solutions
            it imagines.
          </p>

          <h2>Building Something That Lasts</h2>

          <p>
            As LionHealth continues to find its footing at Columbia,
            Rosie and Harjaisal are looking toward the future with
            a mix of excitement and intention.
          </p>

          <p>
            For Rosie, one of the most rewarding parts of the
            experience is the opportunity to watch an idea take
            shape through the collective effort of students who
            care about the same mission.
          </p>

          <blockquote>
            “I'm looking forward to building something from zero
            to something,” she says. “It's so exciting to see
            students come together with the same overarching goal,
            knowing that what we're building has the potential to
            help and serve those in need.”
          </blockquote>

          <p>
            Harjaisal is similarly invested in what LionHealth can
            become, particularly in laying the groundwork for future
            generations of members. Through stronger organizational
            systems, educational resources, and accessible project
            documentation, he hopes to help create a club that
            continues to innovate long after his presidency.
          </p>

          <p>
            Their ambitions reflect two sides of the same goal:
            creating meaningful technologies while building a
            community capable of carrying that work forward.
          </p>

          <p>
            And despite the responsibilities that come with leading
            a growing organization, the co-presidents haven't lost
            their sense of humor.
          </p>

          <p>
            Asked to describe Rosie as a piece of medical technology
            or engineering equipment, Harjaisal doesn't hesitate.
          </p>

          <blockquote>
            “Rosie is definitely a stopwatch because she's always
            on time and helps make sure we get all of our work
            done in the kindest way possible!”
          </blockquote>

          <p>
            It's a lighthearted answer, but one that captures
            something central to their leadership: a balance of
            purpose, accountability, and genuine care for the
            people around them.
          </p>

          <p>
            LionHealth is still a young organization, with much
            of its story yet to be written. But under Rosie and
            Harjaisal's leadership, its direction is becoming
            clearer. The club is not simply working to produce
            medical devices. It is creating a space where students
            can learn from one another, take creative risks, build
            lasting friendships, and use their skills in service
            of others.
          </p>

          <p>
            And perhaps that's what makes LionHealth's mission so
            compelling. Before its members can engineer technologies
            that heal, they're learning how to build a community
            that cares.
          </p>

        </div>
      </article>
    </div>
  );
};