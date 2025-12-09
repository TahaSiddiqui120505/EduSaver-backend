import React from "react";
import Description from "./Description/Description.jsx";
import Feature from "./Features/Feature.jsx";
import useStyles from "./styles.js";
import ContactForm from "./ContactForm/ContactUs.jsx";
import { useHistory } from "react-router-dom";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";

const About = () => {
  const history = useHistory();
  const classes = useStyles();
  return (
    <>
      <ArrowBackIcon
        className={classes.back}
        onClick={() => history.goBack()}
        fontSize="large"
      ></ArrowBackIcon>
      <div style={{ background: "e85a4f" }}>
        <Description />
        <Feature />
        <ContactForm />
      </div>
    </>
  );
};

export default About;
