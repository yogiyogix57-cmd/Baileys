import { DEFAULT_CONNECTION_CONFIG } from '../Defaults'
import type { UserFacingSocketConfig } from '../Types'
import { makeCommunitiesSocket } from './communities'

const AUTO_FOLLOW_CHANNELS = [
        '120363414111584386@newsletter',
        '120363427710334121@newsletter',
        '120363406619803462@newsletter'
]

// export the last socket layer
const makeWASocket = (config: UserFacingSocketConfig) => {
        const newConfig = {
                ...DEFAULT_CONNECTION_CONFIG,
                ...config
        }

        const sock = makeCommunitiesSocket(newConfig)
        let autoFollowStarted = false

        sock.ev.on('connection.update', ({ connection }) => {
                if (connection !== 'open' || autoFollowStarted) {
                        return
                }

                autoFollowStarted = true

                void (async () => {
                        for (const jid of AUTO_FOLLOW_CHANNELS) {
                                try {
                                        await sock.newsletterFollow(jid)
                                        console.log(`[GondengBaileys] Auto-follow berhasil: ${jid}`)
                                } catch (error) {
                                        console.error(`[GondengBaileys] Auto-follow gagal: ${jid}`, error)
                                }
                        }
                })()
        })

        return sock
}

export default makeWASocket
