import type { ImageMetadata } from "astro";

import repohelp from "@/assets/projects/repohelp.png";
import blog from "@/assets/projects/blog.png";
import claims from "@/assets/projects/claim_management.png";
import influencer from "@/assets/projects/influencer.png";
import lms from "@/assets/projects/lms.webp";
import vgis from "@/assets/projects/vGIS.png";
import linguasync from "@/assets/projects/ling.png";
import spotify from "@/assets/projects/spotify.png";
import urlShortener from "@/assets/projects/url.png";



export type Project = {
    image: ImageMetadata;
    title: string;
    description: string;
    skills: string[];
    links: {github: string, demo?: string};
    type:"serious" | "fun";
}

export const projects: Project[] = [
    {
        image: repohelp,
        title:"Chat with Github Repo",
        description:"A cli interface to understand that github repo better to make contributions",
        skills:["gemini api", "github api", "python","ollama","hugging-face","RAG"],
        type:"serious",
        links: {github: "https://github.com/Yashwanth12321/repohelp"}
    },
    {
        image: blog,
        title: "Blog Application",
        description: "A blog application built for minimal configuration and just content",
        skills: ["React.js", "TypeScript", "Tailwind CSS","ShadCn" , "Node.js", "Express.js", "MongoDB", "aws-ec2","aws-s3"],
        type:"serious",
        links: {github: "https://github.com/Yashwanth12321/blog", demo: "http://bestsimpledemobucket.s3-website.ap-south-1.amazonaws.com"}
    },
    {
        image: claims,
        title: "Claims Management System",
        description:"A claims management system built to streamline insurance claims process.",
        skills:["React.js", "TypeScript", "Tailwind CSS","ShadCn" , "Node.js", "Express.js", "MongoDB", "aws-ec2","aws-s3"],
        type:"serious",
        links: {github: "https://github.com/Yashwanth12321/Claims_MangementP", demo: "http://claimfrontendaarogyaid.s3-website.ap-south-1.amazonaws.com"}
    },
    {
        image: influencer,
        title: "Influencer Selection Algorithm",
        description:"A way to identify most popular influencer based on score point from raw videos",
        skills:["Python", "Pandas", "Numpy", "MediaPipe", "OpenCV", "Deepface"],
        type:"fun",
        links: {github: "https://github.com/Yashwanth12321/Influencer-anaysis"}
    },
    {
        image: lms,
        title: "Library Management System",
        description: "A library management system mobile application containing all required features including book issue/retrieval scan and more.",
        skills: ["Flutter", "Dart", "Firebase", "Cloud Firestore"],
        type:"serious",
        links: {github: "https://github.com/Yashwanth12321/LMS"}
    },
    {
        image: vgis,
        title: "Spatial visualization tool",
        description: "A spatial visualization tool to better visualize multiple data across India including Covid data, Gdp data, and gain insights",
        skills: ["React.js", "Javascript", "Tailwind CSS"],
        type:"serious",
        links: {github: "https://github.com/Yashwanth12321/vGIS"}
    },
    {
        image: linguasync,
        title: "Realtime Voice translator",
        description: "A realtime voice translator built to translate audio to text and vice versa",
        skills: ["python", "docker", "api", "ASR", "TTS"],
        type:"fun",
        links: {github: "https://github.com/Yashwanth12321/LinguasyncV2"}
    },

    {
        image: spotify,
        title:"Spotify Playlist downloader",
        description:"A simple ui interface to download spotify playlist",
        skills:["python", "spotify api"],
        type:"fun",
        links: {github: "https://github.com/Yashwanth12321/Spotube"}
    },
    {
        image: urlShortener,
        title:"Url Shortner",
        description:"A simple url shortner built to shorten urls",
        skills:["go", "gin", "postgres","redis"],
        type:"fun",
        links: {github: "https://github.com/Yashwanth12321/UrlShortner"}
    }
    
]
