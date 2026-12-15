function ShareButton() {
  const sharePage = async () => {
    try {
      await navigator.share({
        title: "Uvis Cleaning Solutions",
        url: "https://uvis-nine.vercel.app/",
      });
    } catch (error) {
      console.log("Sharing cancelled or unavailable.");
    }
  };

  return <button onClick={sharePage} className="share-btn">Share</button>;
}

export default ShareButton;
