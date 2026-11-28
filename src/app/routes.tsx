import { Route, Routes } from 'react-router-dom';
import { PageState } from '../components/common/PageState/PageState';

export function AppRoutes() {
  return <Routes><Route path="*" element={<PageState title="Recepção" description="Preparando o painel da sua pousada." />} /></Routes>;
}
