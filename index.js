require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

const githubData = {
  "login": "vishalRoyy",
  "id": 113340606,
  "node_id": "U_kgDOBsFwvg",
  "avatar_url": "https://avatars.githubusercontent.com/u/113340606?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/vishalRoyy",
  "html_url": "https://github.com/vishalRoyy",
  "followers_url": "https://api.github.com/users/vishalRoyy/followers",
  "following_url": "https://api.github.com/users/vishalRoyy/following{/other_user}",
  "gists_url": "https://api.github.com/users/vishalRoyy/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/vishalRoyy/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/vishalRoyy/subscriptions",
  "organizations_url": "https://api.github.com/users/vishalRoyy/orgs",
  "repos_url": "https://api.github.com/users/vishalRoyy/repos",
  "events_url": "https://api.github.com/users/vishalRoyy/events{/privacy}",
  "received_events_url": "https://api.github.com/users/vishalRoyy/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Vishal roy",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 23,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2022-09-12T08:35:00Z",
  "updated_at": "2025-10-21T20:28:22Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) =>{
    res.send('hiteshdotcom')
})

app.get('/login' , (req, res) =>{
    res.send('<h1>please login at vishal and code</h1>')
})

app.get('/github', (req, res) =>{
  res.json( githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})