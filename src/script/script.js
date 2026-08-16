const homeSection = $('#home')
const aboutSection = $('#about')
const skillsSection = $('#skills')
const projectSection = $('#project')
const contactSection = $('#contact')

const cardProfiile = $('#profile-card')
const shortDescProfile = $('#short-desc-profile')
const profileButton = $('#profile-button')

const aboutImage = $('#about-image')
const aboutTittle = $('#title-section')
const aboutDesc = $('#about-desc')
const achivmentBox = $('#achivement-box')

const skillsTitle = $('#skills-title')
const skillIcons = $$('.skill-icon')

const projectTittle = $('#project-tittle')
const projectBox = $('#project-box')
const projectSlider = $('#box-slider')
const projectList = Array.from(projectSlider.children)
const descMoreProject = $('#desc-more-project')
const buttonMoreProject = $('#button-more-project')

const buttonSlidePrev = $('#button-slide-prev')
const buttonSlideNext = $('#button-slide-next')

const contactTittle = $('#contact-tittle')
const contactButtonBox = $('#contact-button-box')
const contactDesc = $('#contact-desc')

const buttonBars = $('#button-bars')

buttonBars.on('click' , function () {
    const links = Array.from(buttonBars.parentElement.children).slice(1)
    
    if (Array.from(links[0].classList).includes('hidden')) {
        links.forEach(link => {
            link.classList.remove("hidden")
        })
    } else {
        links.forEach(link => {
            link.classList.add("hidden")
        })
    }
    
})
console.dir()

buttonSlideNext.on('click' , function () {
    projectSlider.parentElement.scrollLeft +=projectList[0].clientWidth
})

buttonSlidePrev.on('click' , function () {
    
    projectSlider.parentElement.scrollLeft -=projectList[0].clientWidth
})

let homeSection_animationCelar = 0
homeSection.animationGroup(function() {
    cardProfiile.classList.remove('opacity-0')
    cardProfiile.classList.remove('animate-element-up-out')
    cardProfiile.classList.add('animate-element-down-in')
    
    let timeout1 = setTimeout(function () {
        if (homeSection_animationCelar == 1) {
            clearTimeout(timeout1)
        }
        shortDescProfile.classList.remove('opacity-0')
        shortDescProfile.classList.remove('animate-element-up-out')
        shortDescProfile.classList.add('animate-element-down-in')
        
        let timeout2 = setTimeout(function () {
            profileButton.classList.remove('opacity-0')
            profileButton.classList.remove('animate-element-up-out')
            profileButton.classList.add('animate-element-down-in')
            
            homeSection_animationCelar = 1
        } , 100)
    } , 100)
    
} , function () {
    homeSection_animationCelar = 0;
    cardProfiile.classList.remove('animate-element-down-in')
    cardProfiile.classList.add('animate-element-up-out')
    cardProfiile.classList.add('opacity-0')

    shortDescProfile.classList.remove('animate-element-down-in')
    shortDescProfile.classList.add('animate-element-up-out')
    shortDescProfile.classList.add('opacity-0')

    profileButton.classList.remove('animate-element-down-in')
    profileButton.classList.add('animate-element-up-out')
    profileButton.classList.add('opacity-0')
})

let aboutSection_animationCelar = 0
aboutSection.animationGroup(function () {
    aboutImage.classList.remove('opacity-0')
    aboutImage.classList.remove('animate-element-up-out')
    aboutImage.classList.add('animate-element-down-in')

    aboutTittle.classList.remove('opacity-0')
    aboutTittle.classList.remove('animate-element-up-out')
    aboutTittle.classList.add('animate-element-down-in')

    const timeout1 = setTimeout( function () {
        if (homeSection_animationCelar == 1) {
            clearTimeout(timeout1)
        }
        aboutDesc.classList.remove('opacity-0')
        aboutDesc.classList.remove('animate-element-up-out')
        aboutDesc.classList.add('animate-element-down-in')    
    
        const timeout2 = setTimeout( function () {
            achivmentBox.classList.remove('opacity-0')
            achivmentBox.classList.remove('animate-element-up-out')
            achivmentBox.classList.add('animate-element-down-in')
            aboutSection_animationCelar = 1
        } , 100)
        
    } , 100)


} , function () {
    aboutImage.classList.remove('animate-element-down-in')
    aboutImage.classList.add('animate-element-up-out')
    aboutImage.classList.add('opacity-0') 

    aboutDesc.classList.remove('animate-element-down-in')
    aboutDesc.classList.add('animate-element-up-out')
    aboutDesc.classList.add('opacity-0')   

    aboutTittle.classList.remove('animate-element-down-in')
    aboutTittle.classList.add('animate-element-up-out')
    aboutTittle.classList.add('opacity-0')  

    achivmentBox.classList.remove('animate-element-down-in')
    achivmentBox.classList.add('animate-element-up-out')
    achivmentBox.classList.add('opacity-0')  
    aboutSection_animationCelar = 0
})

skillsSection.animationGroup(function () {
    skillsTitle.classList.remove('opacity-0')
    skillsTitle.classList.remove('animate-element-up-out')
    skillsTitle.classList.add('animate-element-down-in')

    let index = 0;
    let maxIndex = skillIcons.length
    
    function revealRecursive () {
        skillIcons[index].classList.remove('opacity-0')
        skillIcons[index].classList.remove('animate-element-up-out')
        skillIcons[index].classList.add('animate-element-down-in')
        index++;
        if (index < maxIndex) {
            
            let timeout1 = setTimeout(function() {
                revealRecursive();
            } , 50)
        }
    }

    revealRecursive();
    

} , function () {
    skillIcons.forEach(skillIcon => {
        skillIcon.classList.remove('animate-element-down-in')
        skillIcon.classList.add('animate-element-up-out')
        skillIcon.classList.add('opacity-0')
    })
    skillsTitle.classList.remove('animate-element-down-in')
    skillsTitle.classList.add('animate-element-up-out')
    skillsTitle.classList.add('opacity-0') 

})

let projectSection_animationClear = 0
projectSection.animationGroup(function () {
    projectTittle.classList.remove('opacity-0')
    projectTittle.classList.remove('animate-element-up-out')
    projectTittle.classList.add('animate-element-down-in')

    projectBox.classList.remove('opacity-0')
    projectBox.classList.remove('animate-element-up-out')
    projectBox.classList.add('animate-element-down-in')

    const timeout = setTimeout(function () {
        if (projectSection_animationClear == 1) {
            clearTimeout(timeout)
        }
        descMoreProject.classList.remove('opacity-0')
        descMoreProject.classList.remove('animate-element-up-out')
        descMoreProject.classList.add('animate-element-down-in')

        buttonMoreProject.classList.remove('opacity-0')
        buttonMoreProject.classList.remove('animate-element-up-out')
        buttonMoreProject.classList.add('animate-element-down-in')
        projectSection_animationClear = 1
    } , 100)
    
} , function () {
    projectTittle.classList.remove('animate-element-down-in')
    projectTittle.classList.add('animate-element-up-out')
    projectTittle.classList.add('opacity-0') 
    
    projectBox.classList.remove('animate-element-down-in')
    projectBox.classList.add('animate-element-up-out')
    projectBox.classList.add('opacity-0') 

    descMoreProject.classList.remove('animate-element-down-in')
    descMoreProject.classList.add('animate-element-up-out')
    descMoreProject.classList.add('opacity-0') 

    buttonMoreProject.classList.remove('animate-element-down-in')
    buttonMoreProject.classList.add('animate-element-up-out')
    buttonMoreProject.classList.add('opacity-0')
    
    projectSection_animationClear = 0
})

let contactSection_AnimationClear = 0
contactSection.animationGroup(function () {
    contactTittle.classList.remove('opacity-0')
    contactTittle.classList.remove('animate-element-up-out')
    contactTittle.classList.add('animate-element-down-in')
    
    const timeout = setTimeout(function () {
        if (contactSection_AnimationClear == 1) {
            clearTimeout(timeout)
        }
        contactDesc.classList.remove('opacity-0')
        contactDesc.classList.remove('animate-element-up-out')
        contactDesc.classList.add('animate-element-down-in')

        contactButtonBox.classList.remove('opacity-0')
        contactButtonBox.classList.remove('animate-element-up-out')
        contactButtonBox.classList.add('animate-element-down-in')

        contactSection_AnimationClear = 1
    } , 100)
    
} , function () {
    contactTittle.classList.remove('animate-element-down-in')
    contactTittle.classList.add('animate-element-up-out')
    contactTittle.classList.add('opacity-0') 

    contactDesc.classList.remove('animate-element-down-in')
    contactDesc.classList.add('animate-element-up-out')
    contactDesc.classList.add('opacity-0') 

    contactButtonBox.classList.remove('animate-element-down-in')
    contactButtonBox.classList.add('animate-element-up-out')
    contactButtonBox.classList.add('opacity-0')  
    contactSection_AnimationClear = 0   
})