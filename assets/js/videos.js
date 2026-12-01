/* Editable central data. Titles are neutral until verified; replace "title" with real ones. */
const SITE = {
  channelUrl: "https://www.youtube.com/@hervich",
  subscribers: "110,000+",          // approximate, edit as it changes
  socials: [
    {n:"YouTube",u:"https://www.youtube.com/@hervich",i:"bi-youtube"},
    {n:"Facebook",u:"https://www.facebook.com/herve.gilles.3532",i:"bi-facebook"},
    {n:"Instagram",u:"https://www.instagram.com/compositeur_hervegilles/",i:"bi-instagram"},
    {n:"X",u:"https://x.com/herve_gill60519",i:"bi-twitter-x"},
    {n:"Threads",u:"https://www.threads.com/@compositeur_hervegilles",i:"bi-threads"}
  ]
};
const VIDEO_IDS = ["Elo_Iv4mWrQ","Y6dE7iQlMds","00o3HTlhP2o","jVASYOYu2XQ","NXrdkbbZRxw","XooXLqJobuM","bYpii7d9NGE","dw-2Njn1Oxk","tLYAN8BSUto","ypGhMSO0MRA","o4f5LC4eFuo","FELfo4EmlOc","W2aX9LoMeMA","KNRVR9jto6Y","vPJuZF0HnG4","6q0dmjP6gSc","O6K2R9iIr_k","7y35FPBa3eI","faIGcvXMXVk","BGXQN2PdJ3c","RPS3G9ux9jg"];
const VIDEOS = VIDEO_IDS.map((id,i)=>({id,title:"Featured Composition",category:"Composition",desc:"",featured:i<3}));
const thumb = id => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;

/* Events: add real events here, e.g. {date:"2027-03-14",title:"Concert",place:"Paris",url:"https://..."} */
const EVENTS=[];
const PHOTO_COUNT=20;
