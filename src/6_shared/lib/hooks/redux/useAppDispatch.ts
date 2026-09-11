import type { AppDispatch } from '@app/store/store';
import { useDispatch } from 'react-redux';

const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export default useAppDispatch;
