import type { RootState } from '@app/store/store.ts';
import { useSelector } from 'react-redux';

const useAppSelector = useSelector.withTypes<RootState>();

export default useAppSelector;
