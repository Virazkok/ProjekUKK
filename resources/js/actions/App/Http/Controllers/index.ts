import AuthController from './AuthController'
import PengaduanController from './PengaduanController'
import FeedbackController from './FeedbackController'
import Settings from './Settings'


const Controllers = {
    AuthController: Object.assign(AuthController, AuthController),
    PengaduanController: Object.assign(PengaduanController, PengaduanController),
    FeedbackController: Object.assign(FeedbackController, FeedbackController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers