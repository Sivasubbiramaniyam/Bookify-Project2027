// Bookify – social media links on the About page.

const socialLinks = {
  facebook: "https://www.facebook.com/",
  youtube: "https://www.youtube.com/",
  instagram: "https://www.instagram.com/",
  whatsapp: "https://web.whatsapp.com/",
};

// Add click event to each icon
document.querySelectorAll(".icon").forEach((icon) => {
  icon.addEventListener("click", () => {
    const platform = icon.classList[1]; // like 'facebook'
    const url = socialLinks[platform];
    if (url) {
      window.open(url, "_blank");
    }
  });
});
