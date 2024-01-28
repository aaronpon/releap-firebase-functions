import { ApifyClient } from 'apify-client'
import { ApifyTwitterRes } from './types'
import axios from 'axios'

// Initialize the ApifyClient with API token
const apikeys = [
    { token: process.env.APIFY_TOKEN_1, client: 'inalienable_pony/twitter-scraper-task' },
    { token: process.env.APIFY_TOKEN_2, client: 'guiltless_shrub/twitter-scraper' },
    { token: process.env.APIFY_TOKEN_3, client: 'scrupulous_nut/twitter-scraper-task' },
    {
        token: process.env.APIFY_TOKEN_4,
        client: 'user-zl3ztde5nnpbrvqjb/twitter-scraper-task',
    },
    {
        token: process.env.APIFY_TOKEN_5,
        client: 'user-xtazqikwnu4us7ace/twitter-scraper-task',
    },
]

export const scrapeProfile = async (twitterProfileName: string, activeAccount: number): Promise<ApifyTwitterRes[]> => {
    const client = new ApifyClient({
        token: apikeys[activeAccount].token,
    })

    const task = client.task(apikeys[activeAccount].client)

    try {
        const run = await task.call({
            addUserInfo: false,
            profileMode: 'replies',
            tweetsDesired: 100,
            proxyConfig: {
                useApifyProxy: true,
            },
            handles: [twitterProfileName],
        })

        const { items }: any = await client.dataset(run.defaultDatasetId).listItems()

        return items
    } catch (e) {
        const { data } = await axios.get(
            `https://releap-social-bucket.s3.us-west-2.amazonaws.com/${twitterProfileName}.json`,
        )
        console.log(e)
        return data
    }
}
