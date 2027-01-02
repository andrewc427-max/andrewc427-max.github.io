// Add photos to the "photos" folder, then list them here.
// position = which part stays in view: "left% top%" ("50% 20%" keeps the top, where faces usually are)
// zoom = 1 is normal, 1.3 is closer (profile circle only)
window.PICS = {
  profile: { src: "photos/profile.jpg", position: "50% 50%", zoom: 1, alt: "Andrew at graduation" },
  // "hover" is the photo next to About me; "campus" is next to Education
  campus:  { src: "photos/illinois-logo.png", position: "50% 50%", alt: "University of Illinois logo" },
  hover:   { src: "photos/taipei.jpg",     position: "20% 80%", zoom: 1.3, alt: "Andrew looking at Taipei 101" },
  medium:  { src: "photos/medium.png" }, // the Medium icon
  work: [
    { src: "photos/capital-one-sign.jpg", position: "50% 50%", alt: "Day one at Capital One" },
    { src: "photos/team-room.jpg", position: "50% 50%", alt: "Hosted a professional panel with Partnerships for the Future" },
    { src: "photos/turkey-trot.jpg", position: "50% 71%", alt: "Capital One Turkey Trot 2025" },
    { src: "photos/capital-one-lobby.jpg", position: "50% 50%", alt: "Squad in Richmond!" },
    { src: "photos/team-stairs.jpg", position: "50% 45%", alt: "Photo with the entire MDP cohort" },
  ],
  education: [
    { src: "photos/quad.jpg", position: "50% 50%", alt: "With my executive board" },
    { src: "photos/grad-confetti.jpg", position: "50% 50%", alt: "Graduation confetti on the Quad" },
    { src: "photos/ischool-team.jpg", position: "50% 100%", alt: "Student Ambassadors for the iSchool" },
    { src: "photos/ischool.jpg", position: "50% 43%", alt: "Cap and gown at the iSchool" },
    { src: "photos/mock-interviews.jpg", position: "50% 38%", alt: "Recruiting event with my fraternity brothers" },
    { src: "photos/quad-friends.jpg", position: "50% 42%", alt: "Squad!" },
    { src: "photos/phm-group.jpg", position: "50% 60%", alt: "Fraternity-wide photo" },
    { src: "photos/grad-friends.jpg", position: "50% 50%", alt: "With friends at graduation" },
  ],
};
