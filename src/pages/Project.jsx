import React from 'react'
import ProjectCard from '../components/projects/ProjectCard'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap' 
import { ScrollTrigger } from 'gsap/ScrollTrigger'


const Project=()=> {
  const projects = [
                    {image1:'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
                    image2:'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'},
                   
                    {image1:'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
                     image2:'https://k72.ca/uploads/caseStudies/COUP_FUMANT/CF_thumbnail-1280x960.jpg'},

                    {image1: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg',
                     image2:'https://k72.ca/uploads/caseStudies/A_table/thumbnailimage_atable2-1280x960.jpg'},

                     {image1:'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
                      image2:'https://k72.ca/uploads/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail-1280x960.jpg'},

                      {image1:'https://k72.ca/uploads/caseStudies/BEST/BEST_site_menu_Thumbnail-1280x960.jpg',
                       image2:'https://k72.ca/uploads/caseStudies/A_table/thumbnailimage_atable2-1280x960.jpg'},

                       {image1:'https://k72.ca/uploads/caseStudies/SollioAg/thumbnailimage_SollioAg-1280x960.jpg',
                       image2:'https://k72.ca/uploads/caseStudies/OSM/thumbnail_OSM_1280-1280x960.jpg'},

                       {image1:'https://k72.ca/uploads/caseStudies/CRISIS24/crisis24_behance_1920X1200_cartes-1280x960.jpg',
                        image2:'https://k72.ca/uploads/caseStudies/PME-MTL/PME-MTL_Thumbnail-1280x960.jpg'},

                       {image1:'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg',
                        image2:'https://k72.ca/uploads/caseStudies/FRUITE/Fruite_thumbnail_bbq-1280x960.jpg'}
  ]    
  
  gsap.registerPlugin(ScrollTrigger)
  useGSAP(function (){
    gsap.from('.hero',{
      height:'100px',
      stagger:{
        amount:0.4
      },
      scrollTrigger:{
          trigger:'.lol',
         
          start:'top 100%',
          end:'top -150%',
          scrub:true


      }

    })
  })



  return (
    <div className='p-4 mb-[100vh]'>
      <div className='pt-[45vh]'>
        <h1 className='font-[font2] text-[8vw] uppercase '>Projets</h1>
      </div>
      <div className='-mt-12 lol'>
       {projects.map(function(elem, idx){ 
        return <div key={idx} className=' hero w-full h-[700px] mb-4 flex gap-4'>
          <ProjectCard image1={elem.image1} image2={elem.image2}/>
          </div>
       })}

      </div>
    </div>  
  )
}

export default Project