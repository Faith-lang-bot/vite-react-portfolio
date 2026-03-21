import React, {useState} from "react";
import "./Contact.css";
import email_icon from "/src/assets/email.png";
import phone_icon from "/src/assets/telephone.png";
import location_icon from "/src/assets/location.png";
import github_icon from "/src/assets/github.png";
import linkedin_icon from "/src/assets/linkedin.png";
import twitter_icon from "/src/assets/twitter.png";

function Contact() {

  const[name, setName] =useState("");
  const[email,setEmail] =useState("");
  const[message, setMessage] =useState("");
  // {} is an empty object
  const[errors,setErrors]= useState({});
  // const[errors,setErrors]= useState("");

  function handleNameChange(event){
    setName(event.target.value)
  }

  function handleEmailChange(event){
    setEmail(event.target.value)
  }

  function handleMessageChange(e){
    setMessage(e.target.value)
  }

  // when the user clicks the button, the form tries to reload the page but preventdefault() stops that
 async function handleSubmit(event){
    event.preventDefault();
 
// creates a new object that will store validation errors
      const newErrors = {};
      // This line creates a regular expression (regex) used to check if an email looks valid.
      // for email validation, password rules,phone numbers,searching text
      // it checks text@text.text
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


      // name.trim()- removes spaces so it checks if name is empty and adds error
      if(!name.trim()){
      newErrors.name = "Please enter your name"
  }

      if(!email.trim()){
      newErrors.email = "Please enter your email"
  }

      if(!message.trim()){
      newErrors.message = "Please enter a message"
  }

  // .test() checks if the email matches the pattern.
      if(!emailPattern.test(email)){
      newErrors.email = "Enter a valid email address";
}

  // save errors to state
      setErrors(newErrors);
  
      // Object.keys(newErrors) → returns keys in the object
      if(Object.keys(newErrors).length === 0){

        // used for error handling when making API requests, if sth fails it goes to catch
        try{
          const response = await fetch("http://127.0.0.1/contact", {
            // POST is used to send data to the server
            method: "POST",
            // this tells the server im sending a JSON data
            headers:{
              "content-Type":"application/json"
            },
            // JSON.stringify() converts javascript objects into JSON
            body: JSON.stringify({
              name,
              email,
              message
            })
          });

// converts the server response from JSON into a javascript object
          const data = await response.json();
          // prints the backend response in the browser console
          console.log("Server response:", data);

          // sows a popup message to the user after the message is sent
          alert("Message sent successfully!");

// If something fails (server down, network error), it prints the error in the console.
        }catch(error){
          console.error("Error sending message:", error);
        }
        // If there are no errors, the form is considered valid.
        // Log an object containing the name, email, and message values when the form is successfully submitted.
       
    }

    // clears the form after submission
      setName("");
      setEmail("");
      setMessage("");
      }


  return (
    // adding id gives the section a reference we can scroll to
    <section  id="contact" className="contact">
      <h1 className="contact-title">Get In Touch</h1>

      <div className="contact-text">
            <p>
              Have a project in mind? Let's work together to
              create something amazing
            </p>
          </div>

      <div className="contact-content">
        
        {/* LEFT SIDE */}
        <div className="contact-left">

          <h2 className="contact-info">Contact Information</h2>

          {/* Email */}
          <div className="contact-details">
            <img src={email_icon} alt="Email Icon" />
            <div>
              <h3>Email</h3>
              <p>odhiambofaith2004@gmail.com</p>
            </div>
          </div>

          {/* Phone */}
          <div className="contact-details">
            <img src={phone_icon} alt="Phone Icon" />
            <div>
              <h3>Phone</h3>
              <p>+254 793921969</p>
            </div>
          </div>

          {/* Location */}
          <div className="contact-details">
            <img src={location_icon} alt="Location Icon" />
            <div>
              <h3>Location</h3>
              <p>Kakamega, Kenya</p>
            </div>
          </div>

          <h4>Follow Me</h4>

          <div className="contact-follow">
            <img src={github_icon} alt="GitHub" />
            <img src={linkedin_icon} alt="LinkedIn" />
            <img src={twitter_icon} alt="Twitter" />
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
          <form onSubmit={handleSubmit}>

          <label>Your Name</label>

          <input type="text"
          placeholder="John Doe"
          value={name}
          onChange={handleNameChange}/>
          {/* if errors.name exists show the error */}
          {errors.name && <p className="error">{errors.name}</p>}

          <label>Email Address</label>

          <input type="email"
          placeholder="john@example.com"
          value={email}
          onChange={handleEmailChange} />
          {errors.email && <p className="error">{errors.email}</p>}

          <label>Message</label>

          <textarea 
          placeholder="Tell me about your project..."
          value={message}
          onChange={handleMessageChange}
          />
          {errors.message && <p className="error">{errors.message}</p>}

          <button className="contact-btn">Send Message</button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;