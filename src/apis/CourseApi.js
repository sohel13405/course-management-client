export const courseCreatedByPromise = email =>{
    return fetch(`https://course-management-server-fawn.vercel.app/course?email=${email}`)
     .then(res => res.json())
}