// src/components/Profile.jsx
import React from 'react';
import './Profile.css';
import vinylImage from '../assets/images/vinyl.png'; 
import profilePhoto from '../assets/images/profile-pic.jpeg'; // Assuming you add a profile photo here

const Profile = () => {
    // UPDATED Dummy Data
    const userInfo = {
        name: "Soham Shinde",
        number: "+91 77189 11933", // NEW FIELD
        email: "sohamshinde07102@gmail.com", // Existing, but confirming
        photo: profilePhoto, // Use the imported photo
        credits: 50, // Time Banking Credits (NEW FIELD)
        services: "Web Design, Tutoring, Home Repair", // NEW FIELD
        skills: ["React", "JavaScript", "HTML/CSS", "Node.js", "Git"],
        bio: "Front-end developer focused on building scalable and accessible web applications."
    };

    return (
        <div className="profile-container">
            <div className="main-profile-content">
                <h1 className="profile-title-overlay">User Profile</h1>

                <div className="profile-details">
                    {/* --- BASIC INFO SECTION --- */}
                    <div className="info-group basic-info">
                        <h2>Basic Info</h2> {/* Title like "Basic info" in your example */}
                        
                        <div className="profile-photo-row">
                            <img src={userInfo.photo} alt={`${userInfo.name}'s Profile`} className="profile-photo"/>
                            <div className="photo-actions">
                                <span>Upload new picture</span>
                                <span className="remove-link">Remove</span>
                            </div>
                        </div>

                        {/* Data Rows */}
                        <div className="data-row">
                            <span className="data-label">Name</span>
                            <span className="data-value">{userInfo.name}</span>
                        </div>
                        <div className="data-row">
                            <span className="data-label">Number</span>
                            <span className="data-value">{userInfo.number}</span>
                        </div>
                        <div className="data-row">
                            <span className="data-label">Email</span>
                            <span className="data-value">{userInfo.email}</span>
                        </div>
                    </div>
                    
                    <hr className="divider"/>

                    {/* --- TIME BANKING / SERVICES SECTION --- */}
                    <div className="info-group time-banking-info">
                        <h2>TimeBank Info & Services</h2>

                         <div className="data-row">
                            <span className="data-label">Credits</span>
                            <span className="data-value">{userInfo.credits}</span>
                        </div>
                        <div className="data-row full-row">
                            <span className="data-label">Services</span>
                            <span className="data-value services-value">{userInfo.services}</span>
                        </div>
                    </div>
                    
                    {/* You can remove the old Contact Information section if it duplicates data */}
                    
                    {/* --- EXISTING SKILLS AND BIO --- */}
                    <section className="skills">
                        <h2>Skills</h2>
                        <ul>
                            {userInfo.skills.map((skill, index) => (
                                <li key={index}>{skill}</li>
                            ))}
                        </ul>
                    </section>

                    <section className="bio">
                        <h2>About Me</h2>
                        <p>{userInfo.bio}</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Profile;
