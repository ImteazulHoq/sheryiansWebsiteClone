import Card from './Card'
const Courses: React.FC = () => {
  return (
    <section id='courses' className='scroll-mt-36 px-5 sm:px-10 lg:px-16'>
      <h2 className='Neue mb-4 pt-28 text-4xl sm:pt-46'>Courses Offered.</h2>
      <p className='mb-10 text-sm text-[#bbb]'>Course information shown here may be outdated. Check the official course catalog for current availability and pricing.</p>
      <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4'>
        <Card course="Data Science and Analytics with GenAl" thumbnail="https://ik.imagekit.io/sheryians/courses_gif/undefined-ai-web-thumb-v7_Ois5c2bkq.jpeg" live="LIVE BATCH" language="HINGLISH" discount="Limited Time Discount" discountedprice="₹6999" originalprice="₹12999" discountpercentage="46% OFF" />

        <Card course="2.0 Job Ready Al Powered Cohort: Web + DSA + Aptitude" thumbnail="https://ik.imagekit.io/sheryians/Cohort%202.0/cohort-3_ekZjBiRzc-2_76HU4-Mz5z.jpeg?updatedAt=1757741949621" live={true} language="HINGLISH" discount="Early Bird Discount" discountedprice="₹5999" originalprice="₹11999" discountpercentage="50% OFF" />

        <Card course="DSA Domination Cohort" thumbnail="https://ik.imagekit.io/sheryians/courses_gif/undefined-web-dsa-thumb-10_ZKtPNgmW_.webp_Zhu2w1to5h.jpeg" live={true} language="HINGLISH" discount="Limited Time Discount" discountedprice="₹6600" originalprice="₹7500" discountpercentage="12% OFF" />

        <Card course="Job Ready Al Powered Cohort: Web + DSA + Aptitude" thumbnail="https://ik.imagekit.io/sheryians/courses_gif/undefined-IMG_5100_7vO7pODI9.JPG" live={true} language="HINGLISH" discount="Limited Time Discount" discountedprice="₹5999" originalprice="₹11999" discountpercentage="50% OFF" />

        <Card course="ThreeJS Domination" thumbnail="https://ik.imagekit.io/sheryians/courses_gif/undefined-maxresdefault_5-AHh9_1Y.jpg" live="LIVE BATCH" language="HINDI" discount="Limited Time Discount" discountedprice="₹2499" originalprice="₹3500" discountpercentage="32% OFF" />

        <Card course="Java & DSA Domination" thumbnail="https://ik.imagekit.io/sheryians/courses_gif/undefined-javaas_Large_jY0Wighav__6PygWBZQ.jpeg" live="LIVE BATCH" language="HINGLISH" discount="Limited Time Discount" discountedprice="₹4999" originalprice="₹9999" discountpercentage="50% OFF" />

        <Card course="Aptitude & Reasoning for Campus Placements" thumbnail="https://ik.imagekit.io/sheryians/courses_gif/undefined-apti_reasoning_45vyAnZ4y.jpeg" live="LIVE BATCH" language="HINGLISH" discount="Limited Time Discount" discountedprice="₹1100" originalprice="₹1999" discountpercentage="55% OFF" />

        <Card course="Front End Domination: Create Anything with Code" thumbnail="https://ik.imagekit.io/sheryians/courses_gif/Front-End_Domination__Create_Anything_with_Code-FRONTENDTHUBNAIL_Wf8WqcNJx.jpg" live="LIVE BATCH" language="HINDI" discount="Limited Time Discount" discountedprice="₹3999" originalprice="₹9999" discountpercentage="60% OFF" />
      </div>
    </section>
  )
}

export default Courses
