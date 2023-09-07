import { ApifyClient } from 'apify-client'
import { ApifyTwitterRes } from './types'

// Initialize the ApifyClient with API token
const apikeys = [
    { token: process.env.APIFY_TOKEN_1, client: 'inalienable_pony/twitter-scraper-task' },
    { token: process.env.APIFY_TOKEN_2, client: 'guiltless_shrub/twitter-scraper' },
    { token: process.env.APIFY_TOKEN_3, client: 'scrupulous_nut/twitter-scraper-task' },
    {
        token: process.env.APIFY_TOKEN_4,
        client: 'user-zl3ztde5nnpbrvqjb/twitter-scraper-task',
    },
]

const activeAccount = 3

const client = new ApifyClient({
    token: apikeys[activeAccount].token,
})

export const scrapeProfile = async (twitterProfileName: string): Promise<ApifyTwitterRes[]> => {
    const task = client.task(apikeys[activeAccount].client)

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
}
