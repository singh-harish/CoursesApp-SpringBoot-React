import React, { useState, useEffect } from "react";
import Course from "./Course"
import base_url from "./../api/bootapi";
import axios from "axios"; 
import { toast } from "react-toastify";

function AllCourses() {

    useEffect(() => {
        document.title= "All Courses || Capla Softwasa";
        getAllCoursesFromServer();
    }, []);

    function getAllCoursesFromServer(){
        axios.get(`${base_url}/courses`).then(
            (response) => {
                toast.success("Courses loaded");
                setCourses(response.data);
            },
            (error) => {
                toast.error("Courses loading failed");
            }
        );
    };

    const [courses, setCourses]= useState([]);

    return (
        <div className="text-center" >
            <h1>All Courses</h1>
            {
                courses.length>0 ?
                courses.map((item)=> <Course course= {item}/>) :
                "No Courses"
            }
        </div>
    )
}

export default AllCourses;