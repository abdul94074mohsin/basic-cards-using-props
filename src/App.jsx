import React from 'react'
import Card from './components/card.jsx'
export default function App() {
  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    posted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hour",
    location: "Menlo Park, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    posted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hour",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    posted: "1 day ago",
    post: "React Developer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    posted: "3 days ago",
    post: "UI/UX Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hour",
    location: "Los Gatos, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    posted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$75/hour",
    location: "Remote",
  },
  {
    brandLogo: "https://logo.clearbit.com/airbnb.com",
    companyName: "Airbnb",
    posted: "1 week ago",
    post: "Frontend Intern",
    tag1: "Internship",
    tag2: "Entry Level",
    pay: "$25/hour",
    location: "San Francisco, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/spotify.com",
    companyName: "Spotify",
    posted: "6 hours ago",
    post: "Mobile App Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hour",
    location: "Stockholm, Sweden",
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    posted: "3 weeks ago",
    post: "Software Engineer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$72/hour",
    location: "Austin, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    posted: "2 days ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hour",
    location: "San Francisco, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/zomato.com",
    companyName: "Zomato",
    posted: "8 days ago",
    post: "Backend Intern",
    tag1: "Internship",
    tag2: "Entry Level",
    pay: "$20/hour",
    location: "Gurgaon, India",
  },
];
console.log(jobOpenings);

  return (
    <div className='parent'>
    {jobOpenings.map(function(e,idx){

      return <Card key={idx} company={e.companyName} datePosted={e.datePosted} post={e.post} tag1={e.tag1} brandLogo={e.brandLogo} pay={e.pay}  tag2={e.tag2}/>
    })}

    </div>
  )
}
