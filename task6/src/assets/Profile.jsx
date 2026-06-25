import React, { useRef, useState } from "react";
import "./Profile.css";

function Profile() {
  const [image, setImage] = useState(null);
  const [likes, setLikes] = useState(0);

  const fileInput = useRef(null);

  function chooseFile() {
    fileInput.current.click();
  }

  function onFileSelected(e) {
    const file = e.target.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = function () {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function onLikeClick() {
    setLikes(likes + 1);
  }

  return (
    <div className="profile-box">
      <h2>My Profile</h2>

      <div className="pic-area">
        {image ? (
          <img src={image} alt="profile" className="pic" />
        ) : (
          <div className="pic-placeholder">No image selected</div>
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInput}
        onChange={onFileSelected}
        style={{ display: "none" }}
      />

      <button onClick={chooseFile}>Upload Photo</button>

      <div className="like-section">
        <button onClick={onLikeClick}>Like</button>
        <p>Likes: {likes}</p>
      </div>
    </div>
  );
}

export default Profile;