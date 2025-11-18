export const courseCreatedByPromise = email =>{
    return fetch(`http://localhost:3000/course?email=${email}`)
     .then(res => res.json())
}