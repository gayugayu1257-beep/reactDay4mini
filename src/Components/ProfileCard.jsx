const ProfileCard = ({ name = "Unknown", age = "N/A", city = "Unknown" }) => {
  return (
    <div className="card">
        
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
};

export default ProfileCard;
