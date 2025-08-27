/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-no-comment-textnodes */
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilter } from '@fortawesome/free-solid-svg-icons'
import Lottie from 'lottie-react'
import { memo, useEffect, useState } from 'react'
import { Text, useMediaQuery } from '@chakra-ui/react'
import { Link, useSearchParams } from 'react-router-dom'
import Loader from '../../assets/animations/72411-simple-grey-spinner.json'
import { ExperienceCardProps } from '../../utils/types'
import { ExperiencesSidebar, ExperiencesFilters, Paginator } from '../../components'
import { ExperienceCard } from '../../components/Cards'
import NotFound from '../../assets/animations/94729-not-found.json'
import styles from './Experiences.module.scss'
import useExperiencesPosts from '../../hooks/useExperiencesPosts'
import Page500 from '../Page500'
import PageLoader from '../../components/PageLoader'
import { getDataFromLocalStorage } from '../../utils/functions'

function Experiences() {
  const [openFilters, setOpenFilters] = useState(false)
  const [isLargerThan880] = useMediaQuery('(min-width: 880px)')
  const [currPageNo, setCurrPageNo] = useState(1)
  const [isFirstTimeVisited, setIsFirstTimeVisited] = useState(true)
  const [searchParams] = useSearchParams()

  const {
    data: experiencePostData,
    isLoading: isExperiencePostLoading,
    isSuccess,
    isError,
  } = useExperiencesPosts(currPageNo, searchParams.toString())

  useEffect(() => {
    if (isSuccess) setIsFirstTimeVisited(false)
  }, [isSuccess])

  const experiences = [
    {
      id: 1,
      company: 'DE SHAW',
      description_read: `Application Process:

      The application process lasted for about two months. There were three rounds in total.
      Round 1:
      
      The applicants had to fill in their details, JEE and BITSAT ranks, college CGPA, and resume. It also had an essay question which played a major role in the shortlisting process.
      I would recommend working on your essay and getting it reviewed by other people before submitting the final application. It reflects your zeal for learning and how confident you are in yourself.
      Round 2:
          
      It was a coding round on Hackerrank. There were a few MCQ questions based on logical reasoning and mathematics. Three coding questions of Leetcode-medium level were also there.
      Round 3:
          
      This round consisted of two interviews: one coding and one personal interview.
      Coding Interview:
          
      It was one of the best interviews I have had. I was nervous at the start of the interview. But, the interviewer was friendly, and she asked some common daily life questions to calm me down.
      The interviewer asked me three questions. I solved all of them with the help of the interviewer. Throughout the interview, she gave me hints, verified my approach, and kept discussing the thought process with me.
      Due to lack of time, I only dry ran my approach and did not code it.
      After clearing the coding round, I got qualified for the personal interview.
      Result:
          
      Finally, the email came, and I got selected for the mentorship!`,
      imgUrl:
        'https://png.pngtree.com/png-vector/20210529/ourmid/pngtree-flat-style-city-construction-skyline-office-building-combination-png-image_3322655.jpg',
      jobtype: 'DESIS ASCEND EDUCARE',
      selected: true,
      name: 'Eva Sharma',
      difficulty: 'Medium',
      roles: 'SWE',
      created_at: '2022-07-08',
      anonymity: false,
      company_image_url: 'https://avatars.githubusercontent.com/u/2298205?s=200&v=4',
    },
    {
      id: 1,
      company: 'Company 1',
      description_read: 'Round 1 experience',
      imgUrl:
        'https://w7.pngwing.com/pngs/178/595/png-transparent-user-profile-computer-icons-login-user-avatars-thumbnail.png',
      jobtype: 'SWE',
      selected: true,
      name: 'Shubham',
      difficulty: 'Medium',
      roles: 'SWE',
      created_at: '2024-11-05',
      anonymity: false,
      company_image_url:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc5DXpQMHiuact9NvEDHsoL7A-k80mOGcRo_fRniZI_Q&s',
    },
    {
      id: 2,
      company: 'Vector',
      description_read: 'HR Round experience',
      imgUrl:
        'https://png.pngtree.com/png-vector/20210529/ourmid/pngtree-flat-style-city-construction-skyline-office-building-combination-png-image_3322655.jpg',
      jobtype: 'SWE',
      selected: true,
      name: 'Riyal',
      difficulty: 'Medium',
      roles: 'SWE',
      created_at: '2024-07-08',
      anonymity: false,
      company_image_url:
        'https://png.pngtree.com/png-vector/20210529/ourmid/pngtree-flat-style-city-construction-skyline-office-building-combination-png-image_3322655.jpg',
    },
  ]
  let result = []
  let pagesNum = 1

  if (experiencePostData) {
    const { results, pages } = experiencePostData
    result = results
    pagesNum = pages
  }

  const goToNextPage = () => {
    if (currPageNo < pagesNum) setCurrPageNo((pageNo) => pageNo + 1)
  }

  const goToPrevPage = () => {
    if (currPageNo > 1) setCurrPageNo((pageNo) => pageNo - 1)
  }

  const MemoizedExperiencesSideBar = memo(ExperiencesSidebar)

  if (isFirstTimeVisited) {
    return <PageLoader />
  }

  if (isError) {
    return <Page500 />
  }

  return (
    <>
      <div className={styles.title_container}>
        <h1 className={styles.page_name}>Interview Experiences</h1>
        {/* {getDataFromLocalStorage('eligibility') !== 'NA' && (
          <Link to="/experience-form" className={styles.post_exp_btn}>
            Post Your Experience
          </Link>
        )} */}
      </div>
      <div className={styles.content}>
        <div className={styles.posts_grand}>
          <div className={styles.posts}>
            {
              // isExperiencePostLoading ? (
              //   <div className={styles.animation_container}>
              //     <Lottie animationData={Loader} className={styles.animation} />
              //   </div>
              // ) : result.length === 0 ? (
              //   <div className={styles.lottie_container}>
              //     <Text className={styles.heading}>Oops....</Text>
              //     <Text className={styles.para}>Cannot find anything</Text>
              //     <div className={styles.animation_container}>
              //       <Lottie animationData={NotFound} className={styles.animation} />
              //     </div>
              //   </div>
              // ) : (
              // )
              experiences.map((user: ExperienceCardProps) => (
                <ExperienceCard key={user.id} {...user} />
              ))
            }
          </div>
        </div>
        {/* <div className={styles.filter_container}>{isLargerThan880 && <ExperiencesFilters />}</div> */}
        {/* <div className={styles.filter_mobile_container}>
          <FontAwesomeIcon
            onClick={() => {
              setOpenFilters(true)
            }}
            icon={faFilter}
            size="2x"
          />
          {openFilters && <MemoizedExperiencesSideBar setIsSidebarOpen={setOpenFilters} />}
        </div> */}
      </div>
    </>
  )
}

export default Experiences
