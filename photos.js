// Add photos to the "photos" folder, then list them here.
// position = which part stays in view: "left% top%" ("50% 20%" keeps the top, where faces usually are)
// zoom = 1 is normal, 1.3 is closer (profile circle only)
window.PICS = {
  profile: { src: "photos/graduation.jpg", position: "50% 30%", zoom: 1.3, alt: "Andrew at graduation" },
  // "hover" is the photo next to About me; "campus" is next to Education
  campus:  { src: "photos/illinois-logo.png", position: "50% 50%", alt: "University of Illinois logo" },
  hover:   { src: "photos/taipei.jpg",     position: "20% 80%", zoom: 1.3, alt: "Andrew looking at Taipei 101" },
  work: [
    { src: "photos/capital-one-sign.jpg", position: "50% 78%", alt: "Andrew by the Capital One sign" },
    { src: "photos/team-stairs.jpg", position: "50% 45%", alt: "Large group photo on a staircase" },
    { src: "photos/team-room.jpg", position: "50% 50%", alt: "Group photo in a conference room" },
    { src: "photos/turkey-trot.jpg", position: "50% 71%", alt: "Turkey Trot finishers with medals" },
  ],
  education: [
    { src: "photos/quad.jpg", position: "50% 50%", alt: "With friends on the Illinois Quad" },
    { src: "photos/ischool.jpg", position: "50% 43%", alt: "By the School of Information Sciences sign" },
  ],
};
