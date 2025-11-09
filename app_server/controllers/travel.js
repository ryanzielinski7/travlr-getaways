const travelList = (req, res) => {
  res.render('travel', { 
    title: 'Travlr Getaways',
    trips: [
      {
        destination: 'Gale Reef',
        image: '/images/reef1.jpg',
        description1: 'Sed et augue lorem. In sit amet placerat arcu. Mauris volutpat ipsum ac justo mollis vel vestibulum orci gravida. Vestibulum sit amet porttitor odio. Nulla facilisi. Fusce at pretium felis.',
        description2: 'Sed consequat libero ut turpis venenatis ut aliquam risus semper. Etiam convallis mi vel risus pretium sodales. Etiam nunc lorem ullamcorper vitae laoreet.'
      },
      {
        destination: 'Dawson’s Reef',
        image: '/images/reef2.jpg',
        description1: 'Integer magna leo, posuere et dignissim vitae, porttitor at odio. Pellentesque a metus nec magna placerat volutpat. Nunc nisi mi, elementum sit amet aliquet quis, tristique quis nisl.',
        description2: 'Morbi aliquet viverra metus eu consectetur. In lorem dui, elementum sit amet convallis ac, tincidunt vel sapien.'
      },
      {
        destination: 'Claire’s Reef',
        image: '/images/reef3.jpg',
        description1: 'Donec sed felis risus. Nulla facilisi. Donec a orci tellus, et auctor odio. Fusce ac orci nibh, quis semper arcu. Cras orci neque, euismod et accumsan ac, sagittis molestie lorem.',
        description2: 'In hac habitasse platea dictumst. Integer purus justo, egestas eu consectetur eu, cursus in tortor. Quisque nec nunc ac mi ultrices iaculis.'
      }
    ]
  });
};

module.exports = { travelList };