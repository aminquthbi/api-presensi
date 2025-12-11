import db from '@adonisjs/lucid/services/db'

import AccessToken from '#models/core/access_token'

export const handleRemoveTokenSchedule = async () => {
    const sekarang      =   new Date().toLocaleString('sv-SE')
    const DBTransaction =   await db.transaction()

    try {
        const checkRefToken =   await AccessToken.query().where('type', 'refresh').where('expires_at', '<', sekarang).exec()
        const keys          =   checkRefToken.map(row => row.key)

        if ( keys.length ) {
            await AccessToken.query().whereIn('key', keys)
            // @ts-ignore
            .delete({ client: DBTransaction })
        }

        await DBTransaction.commit()
    } catch (error) {
        await DBTransaction.rollback()
    }
}