import scheduler from 'adonisjs-scheduler/services/main'

import { handleRemoveTokenSchedule } from '#schedulers/RemoveTokenSchedule'
import { handleCheckBySistemSchedule } from '#schedulers/CheckBySistemSchedule'

// scheduler.command("inspire").everyFiveSeconds();

scheduler.call(handleRemoveTokenSchedule).dailyAt('01:00')
scheduler.call(handleCheckBySistemSchedule).dailyAt('04:00')