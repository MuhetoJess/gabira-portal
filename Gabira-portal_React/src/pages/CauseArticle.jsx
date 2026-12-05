import { Link, Navigate, useParams } from "react-router-dom";

const sources = {
  wfpRwanda: {
    title: "World Food Programme — Rwanda",
    url: "https://www.wfp.org/countries/rwanda"
  },
  unicefWash: {
    title: "UNICEF Rwanda — Water, sanitation and hygiene",
    url: "https://www.unicef.org/rwanda/water-sanitation-and-hygiene"
  },
  unescoStem: {
    title: "UNESCO — Cracking the code: girls’ and women’s education in STEM",
    url: "https://unesdoc.unesco.org/ark:/48223/pf0000253479"
  },
  whoChw: {
    title: "WHO — Guideline on health policy and system support to optimize community health worker programmes",
    url: "https://www.who.int/publications/i/item/9789241550369"
  }
};

const causes = {
  "rwanda-flood-relief": {
    location: "Rwanda",
    title: "Rwanda Flood Relief Fund",
    image: "/images/rwanda_flood_relief.jpg",
    imageAlt: "Flood relief in Rwanda",
    introduction:
      "Floods can damage homes, interrupt livelihoods and put pressure on food and water supplies. Effective support starts with immediate help and continues through the slower work of recovery and preparation.",
    fact:
      "WFP reports that nearly one in five people in Rwanda is food insecure, and identifies floods among the climate-related pressures affecting food security.",
    factSource: "wfpRwanda",
    sections: [
      {
        heading: "What has been done",
        paragraphs: [
          "WFP reports that when disasters strike in Rwanda, it provides immediate food and nutrition assistance to affected people.",
          "That response matters because a flood can disrupt access to markets and livelihoods just when families most need food, safe water and shelter.",
          "Immediate assistance helps households meet urgent needs while roads, services and local markets are affected. A well-coordinated response also needs to identify who cannot reach distribution points, including older people, people with disabilities and families in isolated areas."
        ],
        sources: ["wfpRwanda"],
        image: {
          src: "/images/Flood-relief-1.png",
          alt: "Flood relief efforts in Rwanda"
        }
      },
      {
        heading: "What is happening now",
        paragraphs: [
          "Alongside emergency relief, WFP describes work to build resilience to climate-related shocks and strengthen social protection. This kind of preparation helps communities and support systems respond before a hazard becomes a prolonged crisis.",
          "The WFP country overview names irregular rainfall, drought and floods as continuing pressures on food security. These are national risk factors, not a report of results from a specific campaign on this site.",
          "Resilience work can help households protect assets, maintain access to food and recover more quickly after a shock. Linking emergency planning with social protection is important: support can then respond to changing needs instead of relying only on one-time distributions after damage has occurred."
        ],
        sources: ["wfpRwanda"]
      },
      {
        heading: "What still needs to be done",
        paragraphs: [
          "Relief cannot end when floodwater recedes. Families may need help restoring safe housing, water and sanitation, replacing essential items and returning to school or work. Local assessments are essential so assistance reaches people with the greatest needs.",
          "Longer-term support can strengthen early warning, evacuation planning and resilient community infrastructure. Donor contributions are most useful when they are directed through accountable organizations that publish what was delivered and to whom.",
          "Recovery plans should also consider the next rainy season. Repairing damaged drainage, protecting essential services and sharing clear warnings can reduce future losses, while community feedback helps ensure that rebuilding reflects the priorities of affected residents."
        ],
          image: {
            src: "/images/Flood-refiel-2.png",
            alt: "Community members responding to flooding in Rwanda"
          }
      }
    ]
  },
  "hope-for-children-school-meals": {
    location: "Kigali",
    title: "Hope for Children Rwanda — School Meals",
    image: "/images/Rwandan_children.png",
    imageAlt: "Children in Rwanda",
    introduction:
      "A meal at school can help children arrive ready to learn while easing one pressure on families. School feeding is also a practical way to connect education, nutrition and local food systems.",
    fact:
      "WFP reports that 32.4% of children under five in Rwanda experience chronic malnutrition and nearly one fifth of the population is food insecure. These are national figures, not a measure of school-age children or this campaign.",
    factSource: "wfpRwanda",
    sections: [
      {
        heading: "What has been done",
        paragraphs: [
          "Rwanda has made school feeding part of its broader education and nutrition response. WFP reports providing school meals to children, including children in host communities around refugee camps, and lists home-grown school feeding among its Rwanda programme areas.",
          "Home-grown approaches can connect meals with local producers, keeping more of the value in communities while making school meals part of a wider food system.",
          "This approach can create a useful link between a child's school day and the livelihoods of nearby farmers. When programmes plan menus around nutritious, locally available foods and procure them reliably, school feeding can support both learning environments and local food markets."
        ],
        sources: ["wfpRwanda"],
        image: {
          src: "/images/Hopefor-children-1.png",
          alt: "Children taking part in a school meal programme"
        }
      },
      {
        heading: "What is happening now",
        paragraphs: [
          "WFP's Rwanda programme continues to work on school meals and food-system resilience. Its country overview reports that food insecurity and child malnutrition remain serious national challenges, so consistent nutrition support remains important.",
          "The figures WFP publishes are national context; they should not be read as the number of children served by a particular school or project.",
          "Ongoing implementation involves more than delivering food: schools need procurement, storage, preparation and food-safety routines that work throughout the year. Clear coordination between education, agriculture and nutrition partners can help schools plan for interruptions and keep meals dependable."
        ],
        sources: ["wfpRwanda"]
      },
      {
        heading: "What still needs to be done",
        paragraphs: [
          "School meal programmes need dependable funding, safe kitchens, nutritious menus and reliable delivery throughout the school year. Where it is feasible, purchasing from local farmers can support livelihoods as well as school meals.",
          "Donors can help sustain these efforts, but should look for clear reporting: how many schools and children are reached, how often meals are served, and how the programme monitors nutrition and food safety.",
          "Programmes should also explain how they reach children who may otherwise be excluded, how they adapt menus to local needs and how they handle disruptions to supply. Those details make it easier to understand whether funding is creating a reliable service rather than a short-lived intervention."
        ],
          image: {
            src: "/images/Hopefor-children-2.webp",
            alt: "Children benefiting from school meals"
          }
      }
    ]
  },
  "clean-water-borehole-wells": {
    location: "Nyagatare",
    title: "Clean Water Initiative — Borehole Wells",
    image: "/images/Rwanda_clean_water.jpg",
    imageAlt: "Clean water initiative in Rwanda",
    introduction:
      "A nearby water point can save time and support health, school attendance and daily life. But a borehole is only a lasting solution when its water is safe, the system is maintained and the community can afford to use it.",
    fact:
      "UNICEF Rwanda reports that 90% of households use an improved drinking-water source, while 70% live within a 15-minute walk of their main source. An improved source does not by itself guarantee safely managed, reliably available water.",
    factSource: "unicefWash",
    sections: [
      {
        heading: "What has been done",
        paragraphs: [
          "UNICEF reports that it has supported water supply for more than 600,000 people in rural Rwanda over the past decade. The organization also works with government partners on water, sanitation and hygiene services.",
          "That progress shows the value of sustained public and community investment. It also shows why the type of access matters: a source may be classed as improved while still being far from home or not consistently safe to drink.",
          "Water access affects more than drinking. It shapes the time available for school, work and caregiving, and it supports hygiene at home and in community facilities. For that reason, a useful project measures whether water is safe and available when needed, not only whether infrastructure was installed."
        ],
        sources: ["unicefWash"],
        image: {
          src: "/images/Clean-water-1.png",
          alt: "A clean water source in Rwanda"
        }
      },
      {
        heading: "What is happening now",
        paragraphs: [
          "UNICEF says it is continuing to expand water services with local authorities and address problems that cause systems to break down. It is also working with government partners on water-quality information, rural water financing and sustainable services.",
          "These details matter for any borehole project: construction is the start, not the finish. Testing, repairs, spare parts and a workable management plan determine whether a new source keeps serving people.",
          "Planning for ongoing operation protects the value of the initial investment. Communities need a way to report faults, access trained repair support and understand how maintenance costs will be covered; without these arrangements, a once-functioning source can become unusable."
        ],
        sources: ["unicefWash"]
      },
      {
        heading: "What still needs to be done",
        paragraphs: [
          "The remaining work includes bringing sources closer to households, protecting water quality and keeping infrastructure functional and affordable. UNICEF's reported gap between improved-source access and a short walk to water highlights that coverage and convenience are not the same thing.",
          "Before funding a new well, communities need a hydrogeological assessment, water-quality testing, a maintenance budget and an agreed local operator. Donors should ask who will maintain the borehole and how failures will be repaired.",
          "A strong water project should publish its location, expected users, testing results and maintenance arrangements. It should also coordinate with existing water services so that new construction fills a demonstrated gap rather than duplicating a nearby source or leaving an unsupported asset behind."
        ],
          image: {
            src: "/images/Clean-water-2.jpg",
            alt: "Community members accessing clean water"
          }
      }
    ]
  },
  "girls-in-stem-scholarship": {
    location: "Huye",
    title: "Girls in STEM Scholarship Fund",
    image: "/images/Rwanda_girls_in_STEM.jpg",
    imageAlt: "Girls exploring science and technology in Rwanda",
    introduction:
      "Talent is everywhere; opportunity is not. Scholarships, equipment, mentors and encouragement can help more girls explore science, technology, engineering and mathematics and imagine themselves in those fields.",
    fact:
      "UNESCO's 2017 global review found that women made up 35% of students enrolled in STEM-related fields in higher education worldwide. This is a global figure, not a current Rwanda-specific enrolment rate.",
    factSource: "unescoStem",
    sections: [
      {
        heading: "What has been done",
        paragraphs: [
          "Research and education programmes have made the gender gap in STEM more visible and have identified barriers that can begin well before university, including stereotypes, unequal encouragement and limited access to learning opportunities.",
          "UNESCO's review brings together evidence on girls' and women's participation in STEM education and points to the need for action across the full learning journey.",
          "The global figure is a reminder that access and participation do not automatically become equal at higher levels of study. Students need opportunities to build confidence in mathematics and science, see how those subjects connect to real work and receive encouragement as they make decisions about further education."
        ],
        sources: ["unescoStem"],
        image: {
          src: "/images/girls-in-STEM-1.jpg",
          alt: "Girls learning about science and technology"
        }
      },
      {
        heading: "What is happening now",
        paragraphs: [
          "Schools, educators and organizations continue to work on inclusive classrooms, hands-on science learning and pathways into further study. The UNESCO statistic is a global benchmark; it should not be presented as a local result for Huye or as evidence that this named scholarship is already operating.",
          "A strong local programme would first establish who is being reached and what barriers students identify, then report enrolment, retention and progression over time.",
          "Hands-on activities, mentoring and contact with women working in technical fields can help students connect classroom lessons with future possibilities. These efforts are most useful when they are sustained and when girls themselves help shape what support is practical and welcoming."
        ],
        sources: ["unescoStem"]
      },
      {
        heading: "What still needs to be done",
        paragraphs: [
          "A scholarship can reduce financial barriers, but lasting access also depends on learning materials, safe transport, mentoring, role models and support to complete courses. Partnerships with schools and local organizations can help make these resources relevant and reachable.",
          "Donors can help build those opportunities. To understand the impact, ask a programme to publish its eligibility criteria, how funds are used and how it measures students' progress without compromising their privacy.",
          "A thoughtful scholarship model can combine financial assistance with academic guidance and a supportive peer network. Tracking applications, awards and continued participation can reveal where students still face barriers and help the programme improve its approach over time."
        ],
          image: {
            src: "/images/girls-in-STEM-2.avif",
            alt: "Girls participating in a STEM activity"
          }
      }
    ]
  },
  "community-health-outreach": {
    location: "Musanze",
    title: "Community Health Outreach",
    image: "/images/Rwanda_community.jpg",
    imageAlt: "Community health outreach in Rwanda",
    introduction:
      "Health information and basic support are most useful when people can reach them early and close to home. Well-supported community health workers can help connect households with local health services.",
    sections: [
      {
        heading: "What has been done",
        paragraphs: [
          "Community health worker programmes are an established approach to extending primary care beyond health facilities. The World Health Organization's guidance sets out how countries can build and support these programmes as part of the wider health system.",
          "This article describes the broader approach. Gabira does not yet publish partner-level results or beneficiary counts for the Community Health Outreach tile.",
          "Workers who are connected to local services can help residents understand where to seek care, share health information and navigate referrals. Their role complements health facilities; it should not be treated as a substitute for clinicians, medicines or timely professional care."
        ],
        sources: ["whoChw"],
        image: {
          src: "/images/rwanda-community-1.webp",
          alt: "Community health outreach in Rwanda"
        }
      },
      {
        heading: "What is happening now",
        paragraphs: [
          "WHO guidance emphasizes that community health workers need training, supervision, supplies, fair compensation and clear links to health facilities. Outreach is more effective when workers can refer people onward and receive support from the services they connect them to.",
          "For a Rwanda-based initiative, current activities and coverage should be confirmed with the implementing health authority or charity rather than inferred from the general cause description.",
          "The guidance also points to the importance of defining responsibilities and integrating community workers into the health system. Those foundations help workers know when to provide information, when to refer someone and how to get support when a case is beyond their role."
        ],
        sources: ["whoChw"]
      },
      {
        heading: "What still needs to be done",
        paragraphs: [
          "Sustained outreach needs dependable medicines and equipment, ongoing training, safe ways to travel, supervision and respectful handling of personal health information. Programmes should also monitor whether people can complete referrals and receive the care they need.",
          "Donor support can strengthen these practical foundations. Before giving, look for a named implementing partner, a clear budget and transparent reporting on services delivered and gaps that remain.",
          "Good reporting should protect patient confidentiality while showing whether outreach is reaching underserved households and whether referrals are completed. Communities should also have a way to share feedback, so services can respond to local priorities and identify problems early."
        ],
          image: {
            src: "/images/rwnada-community-2.jpg",
            alt: "Community members meeting with local health workers"
          }
      }
    ]
  }
};

function SourceLinks({ sourceIds }) {
  if (!sourceIds.length) return null;

  return (
    <p className="cause-story__sources">
      Sources:{" "}
      {sourceIds.map((id, index) => (
        <span key={id}>
          {index > 0 && "; "}
          <a href={sources[id].url} target="_blank" rel="noreferrer">
            {sources[id].title}
          </a>
        </span>
      ))}
    </p>
  );
}

export default function CauseArticle() {
  const { slug } = useParams();
  const cause = causes[slug];

  if (!cause) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="cause-story">
      <Link className="cause-story__back" to="/">&larr; Back to featured causes</Link>
      <article>
        <header className="cause-story__header">
          <p className="cause-story__location">{cause.location}</p>
          <h1>{cause.title}</h1>
          <p className="cause-story__introduction">{cause.introduction}</p>
        </header>

        <figure className="cause-story__featured-image">
          <img src={cause.image} alt={cause.imageAlt} />
        </figure>

        {cause.fact && (
          <aside className="cause-story__fact">
            <p>{cause.fact}</p>
            <SourceLinks sourceIds={[cause.factSource]} />
          </aside>
        )}

        <div className="cause-story__body">
          {cause.sections.map((section) => (
            <section className="cause-story__section" key={section.heading}>
              <div className="cause-story__section-layout">
                <div className="cause-story__section-copy">
                  <h2>{section.heading}</h2>
                  {section.image && (
                    <figure className="cause-story__section-image">
                      <img src={section.image.src} alt={section.image.alt} />
                    </figure>
                  )}
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <SourceLinks sourceIds={section.sources || []} />
                </div>
              </div>
            </section>
          ))}

          <section className="cause-story__call-to-action">
            <h2>Help move this work forward</h2>
            <p>
              Register as a donor to explore causes and decide how you would like to contribute.
              Review each charity's plans and reporting before making a donation.
            </p>
            <Link className="cause-story__register" to="/register">
              Register as a donor
            </Link>
          </section>
          <p className="cause-story__disclaimer">
            Figures describe the cited national or global context. They are not verified outcomes
            for a specific campaign or beneficiary group shown on this site.
          </p>
        </div>
      </article>
    </main>
  );
}
