import { Button } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import recruitData from '../../utils/Data/recruitData'
import { RecruitCard } from '../../components/Cards'
import { Footer } from '../../components'
import landingPageData from '../../utils/Data/landingPageData'
import LandingCompanyCard from '../../components/Cards/LandingCompanyCard'
import styles from './Home.module.scss'
import Chatbot from '../../components/Chatbot'

function Home() {
  return (
    <>
      <div className={styles.main_container}>
        <div className={styles.container}>
          <h1 className={styles.heading}>Training and Placement Office</h1>
          <div className={styles.content}>
            <p>
              The Training and Placement portal at NIT Hamirpur serves two main purposes. Firstly,
              it serves as a platform for students to access job opportunities, company information,
              and the application process. Secondly, it functions as a placement automation tool for
              the Training and Placement Office (TPO). This means that the TPO team can use the
              portal to streamline the entire placement process, from job postings to candidate
              shortlisting and interview scheduling. Overall, the portal is a valuable resource that
              benefits both students and the TPO team in their efforts to achieve successful
              placements.
            </p>
            <div className={styles.button}>
              <Button variant="solid" rightIcon={<FontAwesomeIcon icon={faArrowRight} />}>
              <Link to="/jnf-form">JNF Form</Link>
              </Button>
              <div>
      <Chatbot />
    </div>
            </div>
          </div>
        </div>
        <img className={styles.campus_picture} src="/nitHamirpur.webp" alt="campus_picture" />
      </div>
      <div className={styles.recruit_container}>
        <h1 className={styles.recruit_heading}>Why Recruit from NIT Hamirpur?</h1>
        <div className={styles.info_container_wrapper}>
          <div className={styles.info_container}>
            {recruitData.map((data) => (
              <RecruitCard icon={data.icon} key={data.id} label={data.label} info={data.info} />
            ))}
          </div>
        </div>
      </div>
      <div className={styles.message_container}>
        <img
         src="data:image/jpeg;base64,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"alt="campus_picture"
        />
        <div className={styles.container}>
          <h1 className={styles.heading}>Director&apos;s Message</h1>
          <div className={styles.content}>
            <p>
              The National Institute of Technology Hamirpur is a prestigious engineering institute
              in India that has been granted the status of &quot;An Institute of National
              Importance&quot;. The institute offers top-notch education to its students in
              graduate, postgraduate, and PhD programs. The institute has state-of-the-art
              facilities that have contributed to the success of its students in their respective
              fields. The institute&apos;s students have made a significant impact in the
              organizations they have been associated with, and they possess a perfect combination
              of technical intellect and social awareness. The institute focuses on fostering
              national integration, industry interaction, and basic and applied research.
            </p>
            <div>
              <Link to="https://nith.ac.in/training-placement">
                <Button colorScheme="messenger">READ MORE</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.message_container}>
        <div className={styles.container}>
          <h1 className={styles.heading}>Faculty Incharge&apos;s Message</h1>
          <div className={styles.content}>
            <p>
              Dear Recruiters, We would like to take this opportunity to cordially invite your
              esteemed organization for being empaneled for the Campus Recruitment Drive for Batch
              of 2023. National Institute of Technology Hamirpur is the Technological Hub of Green
              and Clean Himachal Pradesh and it offers a peaceful and serene environment for
              academic growth. NIT Hamirpur has been consistently ranked among the top Engineering
              and Architecture institutions in the country. NIT Hamirpur accords pivotal status to
              research and development in pursuit of excellence. The institute plays a vital role in
              diverse facets of research and development addressing the needs of the nation and
              contributing to global development. Its initiatives toward research and development
              are reflected in its impressive catalogue of research projects funded by National and
              International Organizations and Industries.
            </p>
            <div>
              <Link to="https://nith.ac.in/uploads/topics/tpo-placement-brochure202316641646754035.pdf">
                <Button colorScheme="messenger">READ MORE</Button>
              </Link>
            </div>
          </div>
        </div>
        <img
          src="https://scholar.googleusercontent.com/citations?view_op=view_photo&user=eekO6rIAAAAJ&citpid=3"
          alt="campus_picture"
        />
      </div>
      <div className={styles.top_companies_container}>
        <h1 className={styles.top_companies_heading}>Past Recruiters</h1>
        <div className={styles.info_container_wrapper}>
          <div className={styles.info_container}>
            {landingPageData.map((companiesData: any) => (
              <LandingCompanyCard
                link={companiesData.logo}
                key={companiesData.logo}
                label={companiesData.name}
              />
            ))}
          </div>
        </div>
      </div>
      <div className={styles.footer}>
        <Footer />
      </div>
    </>
  )
}

export default Home
