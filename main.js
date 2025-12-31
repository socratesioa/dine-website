const featureData = {
  tab1: {
    title: "Family Gathering",
    text: "We love catering for entire families. So please bring everyone along for a special meal with your loved ones. We’ll provide a memorable experience for all.",
    desktop: [
      "./images/homepage/family-gathering-desktop.jpg",
      "./images/homepage/family-gathering-desktop@2x.jpg",
    ],
    tablet: [
      "./images/homepage/family-gathering-tablet.jpg",
      "./images/homepage/family-gathering-tablet@2x.jpg",
    ],
    mobile: [
      "./images/homepage/family-gathering-mobile.jpg",
      "./images/homepage/family-gathering-mobile@2x.jpg",
    ],
    alt: "A family sitting around the table, enjoying food",
  },

  tab2: {
    title: "Special Events",
    text: "Whether it’s a romantic dinner or special date you’re celebrating with others we’ll look after you. We’ll be sure to mark your special date with an unforgettable meal.",
    desktop: [
      "./images/homepage/special-events-desktop.jpg",
      "./images/homepage/special-events-desktop@2x.jpg",
    ],
    tablet: [
      "./images/homepage/special-events-tablet.jpg",
      "./images/homepage/special-events-tablet@2x.jpg",
    ],
    mobile: [
      "./images/homepage/special-events-mobile.jpg",
      "./images/homepage/special-events-mobile@2x.jpg",
    ],
    alt: "A family raising their glasses of wine",
  },
  tab3: {
    title: "Social Events",
    text: "Are you looking to have a larger social event? No problem! We’re more than happy to cater for big parties. We’ll work with you to make your event a hit with everyone.",
    desktop: [
      "./images/homepage/social-events-desktop.jpg",
      "./images/homepage/social-events-desktop@2x.jpg",
    ],
    tablet: [
      "./images/homepage/social-events-tablet.jpg",
      "./images/homepage/social-events-tablet@2x.jpg",
    ],
    mobile: [
      "./images/homepage/social-events-mobile.jpg",
      "./images/homepage/social-events-mobile@2x.jpg",
    ],
    alt: "People sitting around the table at a dinner party",
  },
};

const tabs = document.querySelectorAll(".feature-btn");
const panel = document.getElementById("panel");

const featureText = document.getElementById("featureText");
const sourceDesktop = document.getElementById("sourceDesktop");
const sourceTablet = document.getElementById("sourceTablet");
const sourceMobile = document.getElementById("sourceMobile");
const featureImg = document.getElementById("sourceMobile");

function selectTab(tab) {
  const id = tab.id;
  const data = featureData[id];

  tabs.forEach((btn) =>
    btn.setAttribute("aria-selected", btn === tab ? "true" : "false")
  );

  panel.setAttribute("aria-labelledby", id);

  featureText.innerHTML = `
    <h3>${data.title}</h3>
    <p>${data.text}</p>
  `;

  sourceDesktop.srcset = `${data.desktop[0]} 1x, ${data.desktop[1]} 2x`;
  sourceTablet.srcset = `${data.tablet[0]} 1x, ${data.tablet[1]} 2x`;
  sourceMobile.srcset = `${data.mobile[0]} 1x, ${data.mobile[1]} 2x`;

  featureImg.src = data.mobile[0];

  featureImg.alt = data.alt;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    selectTab(tab);
  });
});
