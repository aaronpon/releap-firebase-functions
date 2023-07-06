import { ApifyClient } from 'apify-client'
import { ApifyTwitterRes } from './types'

// Initialize the ApifyClient with API token
const apikeys = [
    { token: process.env.APIFY_TOKEN_1, client: 'inalienable_pony/twitter-scraper-task' },
    { token: process.env.APIFY_TOKEN_2, client: 'guiltless_shrub/twitter-scraper' },
]

const activeAccount = 0

const client = new ApifyClient({
    token: apikeys[activeAccount].token,
})

export const scrapeProfile = async (twitterProfileName: string): Promise<ApifyTwitterRes[]> => {
    const task = client.task(apikeys[activeAccount].client)

    const run = await task.call({
        addUserInfo: false,
        collectOriginalTweetOnly: true,
        debugLog: false,
        handles: [twitterProfileName],
        includeThreadsOnly: false,
        mode: 'own',
        profilesDesired: 1,
        proxyConfig: {
            useApifyProxy: true,
        },
        repliesDepth: 1,
        searchMode: 'live',
        skipRetweets: true,
        tweetsDesired: 2,
        useAdvancedSearch: false,
    })

    const { items }: any = await client.dataset(run.defaultDatasetId).listItems()

    return items
}
