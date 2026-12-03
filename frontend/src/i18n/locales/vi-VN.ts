import common from './vi-VN/common.ts'
import auth from './vi-VN/auth.ts'
import chat from './vi-VN/chat.ts'
import agent from './vi-VN/agent.ts'
import knowledge from './vi-VN/knowledge.ts'
import datasource from './vi-VN/datasource.ts'
import model from './vi-VN/model.ts'
import settings from './vi-VN/settings.ts'
import system from './vi-VN/system.ts'

export default {
  ...common,
  ...auth,
  ...chat,
  ...agent,
  ...knowledge,
  ...datasource,
  ...model,
  ...settings,
  ...system,
}
