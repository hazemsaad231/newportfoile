import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { experience } from "../Data/data";
import SectionHeading from '../shared/SectionHeading';

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-container">
        <SectionHeading
          title="Experience"
          subtitle="Where I've worked and what I've been building along the way."
        />

      <VerticalTimeline lineColor="white">
      {experience.map((data, index) => (
        <VerticalTimelineElement
          date={data.date}
          icon={<FontAwesomeIcon icon={faBriefcase} className="text-white" />}
          contentStyle={{ background: "transparent" }}
          key={index}
        >
          
          <div className="text-white">
          <h3 className="bg-gradient-to-t from-primary to-white bg-clip-text text-transparent font-bold">{data.name}</h3>
          <h4 className="bg-gradient-to-t from-primary to-white bg-clip-text text-transparent font-semibold">{data.title}</h4>
          <p>
            {data.text}
          </p>
          </div>
          
        </VerticalTimelineElement>
))}
      </VerticalTimeline>
      </div>
    </section>
  );
}

export default Experience;