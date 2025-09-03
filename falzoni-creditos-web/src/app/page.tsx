'use client'

import CustomDialog from "@/components/CustomDialog";
import Grid from "@/components/Grid";
import SearchForm from "@/components/SearchForm";
import CreditDetail from "@/components/CreditDetail";
import { useEffect, useState } from "react";
import Credito from "@/_interfaces/credito";

export default function Home() {
  const [dialog, setDialog] = useState({
    open: false,
    title: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [credito, setCredito] = useState<Credito | null>(null);
  const [creditos, setCreditos] = useState<Credito[]>([]);
  const [searchParams, setSearchParams] = useState<{ type: string, value: string } | null>(null);

  const handleSearch = (searchType: string, searchValue: string) => {
    setSearchParams({ type: searchType, value: searchValue });
  };

  // useEffect para simular chamada da API quando os parâmetros de busca mudarem
  useEffect(() => {
    if (searchParams) {
      const onSearchSubmitted = async () => {
        if (searchParams.type === "nfse") {
          await searchByNFse(searchParams.value);
        } else {
          await searchByNumeroCredito(searchParams.value);
        }
      };

      onSearchSubmitted();
    }
  }, [searchParams]);

  async function searchByNFse(numeroNfse: string): Promise<void> {
    setCreditos([]);

    try {
      setLoading(true);

      const result = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/creditos/${numeroNfse}`);
      const data = await result.json();

      if (!data || data.length === 0 || !result.ok) {
        setTimeout(() => {
          setDialog({
            open: true,
            title: 'Ocorreu um erro',
            message: 'Nenhum crédito encontrado.'
          });
          setLoading(false);
        }, 1000);
      } else {
        setLoading(false);
        setCreditos(data);
      }
    } catch (error) {
      console.error('Erro na pesquisa:', error);
      setDialog({
        open: true,
        title: 'Ocorreu um erro',
        message: 'Erro na pesquisa.'
      });
      setLoading(false);
    }
  }

  async function searchByNumeroCredito(numeroCredito: string): Promise<void> {
    setCredito(null);

    try {
      setLoading(true);
      const result = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/creditos/credito/${numeroCredito}`);

      if (!result.ok) {
        setTimeout(() => {
          setDialog({
            open: true,
            title: 'Ocorreu um erro',
            message: 'Nenhum crédito encontrado.'
          });
          setLoading(false);
          return;
        }, 1000);
      } else {
        setLoading(false);
        const data = await result.json();
        setCredito(data);
      }
    } catch (error: any) {
      console.error('Erro na pesquisa:', error);
      setDialog({
        open: true,
        title: 'Ocorreu um erro',
        message: 'Erro na pesquisa.'
      });
      setLoading(false);
    }
  }

  const handleBackToSearch = () => {
    setCredito(null);
    setCreditos([]);
  };

  return (
    <div>
      {credito && <CreditDetail credito={credito} onBack={handleBackToSearch} />}
      <CustomDialog open={dialog.open} onClose={() => { setDialog({ ...dialog, open: false }) }} data={{ title: dialog.title, message: dialog.message }} />
      {creditos.length > 0 && <Grid creditos={creditos} loading={loading} onBack={handleBackToSearch} />}
      {creditos.length === 0 && !credito && <SearchForm loading={loading} onSearch={handleSearch} />}
    </div>
  );
}

