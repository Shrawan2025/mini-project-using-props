import Card from "./component/Card";

const jobOpenings = [
  {
    brandLogo:
      "https://img.freepik.com/premium-vector/google-logo_1273375-1572.jpg?semt=ais_hybrid&w=740&q=80",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Kathmandu",
  },
  {
    brandLogo:
      "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Pokhara",
  },
  {
    brandLogo:
      "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Kathmandu",
  },
  {
    brandLogo:
      "https://yt3.googleusercontent.com/ytc/AIdro_mcjoe00RqGYaR70QodToSTARYxdT4wxG6sCbuGOEEt5k4=s900-c-k-c0x00ffffff-no-rj",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Pokhara",
  },
  {
    brandLogo:
      "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/022013/apple-converted.png?itok=5HAcXPZ8",
    companyName: "Apple",
    datePosted: "1 day ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Kathmandu",
  },
  {
    brandLogo:
      "https://static.vecteezy.com/system/resources/previews/027/127/473/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$52/hr",
    location: "Pokhara",
  },
  {
    brandLogo:
      "https://m.media-amazon.com/images/I/41IwJDT6hjL._AC_UF894,1000_QL80_.jpg",
    companyName: "Tesla",
    datePosted: "6 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Kathmandu",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKsUjAKmBjWxx8oWm8RNb1jWJ7_ZdbOwHaKA&s",
    companyName: "NVIDIA",
    datePosted: "8 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Pokhara",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4OXa58AqOOglVnI_pMPuw-TTkB0TSp1j28Q&s",
    companyName: "Oracle",
    datePosted: "10 weeks ago",
    post: "Database Administrator",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Kathmandu",
  },
  {
    brandLogo:
      "https://blog.adobe.com/en/publish/2020/05/28/media_1d87bf78b1ce19defbef0c7858b4df696215a4048.png?width=750&format=png&optimize=medium",
    companyName: "Adobe",
    datePosted: "9 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Pokhara",
  },
];

function App() {
  return (
    <>
      <div className="flex gap-2 flex-wrap mx-auto justify-center">
        {jobOpenings.map((elem, idx) => {
          return (
            <div key={idx}>
              <Card
                company={elem.companyName}
                days={elem.datePosted}
                post={elem.post}
                tag1={elem.tag1}
                tag2={elem.tag2}
                pay={elem.pay}
                location={elem.location}
                logo={elem.brandLogo}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
