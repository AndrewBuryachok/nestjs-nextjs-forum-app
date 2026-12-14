import { LuLogOut } from 'react-icons/lu';
import CustomAction from '@/components/custom-action';
import LeaveTownForm from '../forms/leave-town-form';

export default function ResidentsAction() {
  return (
    <CustomAction
      action='leave'
      dialog='town'
      icon={<LuLogOut />}
      body={<LeaveTownForm />}
    />
  );
}
