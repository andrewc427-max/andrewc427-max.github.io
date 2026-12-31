// Add photos to the "photos" folder, then list them here.
// position = which part stays in view: "left% top%" ("50% 20%" keeps the top, where faces usually are)
// zoom = 1 is normal, 1.3 is closer (profile circle only)
window.PICS = {
  profile: { src: "photos/profile.jpg", position: "50% 50%", zoom: 1, alt: "Andrew at graduation" },
  // "hover" is the photo next to About me; "campus" is next to Education
  campus:  { src: "photos/illinois-logo.png", position: "50% 50%", alt: "University of Illinois logo" },
  hover:   { src: "photos/taipei.jpg",     position: "20% 80%", zoom: 1.3, alt: "Andrew looking at Taipei 101" },
  work: [
    { src: "photos/capital-one-sign.jpg", position: "50% 50%", alt: "Andrew by the Capital One sign" },
    { src: "photos/team-stairs.jpg", position: "50% 45%", alt: "Large group photo on a staircase" },
    { src: "photos/team-room.jpg", position: "50% 50%", alt: "Group photo in a conference room" },
    { src: "photos/turkey-trot.jpg", position: "50% 71%", alt: "Turkey Trot finishers with medals" },
    { src: "photos/capital-one-lobby.jpg", position: "50% 50%", alt: "With friends in a Capital One lobby" },
  ],
  education: [
    { src: "photos/quad.jpg", position: "50% 50%", alt: "With friends on the Illinois Quad" },
    { src: "photos/ischool.jpg", position: "50% 43%", alt: "By the School of Information Sciences sign" },
    { src: "photos/ischool-team.jpg", position: "50% 100%", alt: "Group holding an Illinois iSchool flag" },
    { src: "photos/mock-interviews.jpg", position: "50% 38%", alt: "Mock interview event" },
    { src: "photos/quad-friends.jpg", position: "50% 42%", alt: "With friends on the Illinois Quad at graduation" },
    { src: "photos/grad-group.jpg", position: "50% 80%", alt: "Graduates in stoles on campus steps" },
    { src: "photos/phm-group.jpg", position: "50% 60%", alt: "Psi Eta Mu group photo" },
  ],
};
