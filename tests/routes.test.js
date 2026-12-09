const request = require('supertest')
const Feedback = require('../models').Feedback
const app = require('../app')

describe('Home page request', () => {
    it('Should return the home page with the developer name', async () => {
        const response = await request(app).get('/')
        expect(response.statusCode).toBe(200)
        expect(response.text).toContain('Marie') // use your name
    })
})