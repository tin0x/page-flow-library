import type { RootState } from '@app/store/store'
import type { InitialState } from '@shared/slices/toast/types'

export const getToastState = (state: RootState): InitialState => state.toastReducer