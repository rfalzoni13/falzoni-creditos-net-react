'use client'

import './Grid.css';
import React from 'react';
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
  Card,
  CardHeader,
  CardContent
} from '@mui/material';
import { CheckCircle, Cancel } from '@mui/icons-material';
import { useDate } from '../hooks/useDate';
import { useCurrency } from '../hooks/useCurrency';
import { usePercentage } from '../hooks/usePercentage';


export default function Grid(props: any) {
  const { onBack } = props;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Card elevation={8}>
        <CardHeader
          title={
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              Lista de Créditos
            </Box>
          }
          sx={{
            backgroundColor: 'success.main',
            color: 'success.contrastText'
          }}
        />

        <CardContent sx={{ padding: 0 }}>
          <Paper elevation={0} sx={{ mb: 3 }}>
            <TableContainer>
              <Table sx={{ minWidth: 650 }} aria-label="tabela de créditos">
                <TableHead>
                  <TableRow>
                    <TableCell>Número de Crédito</TableCell>
                    <TableCell>Número da NFSe</TableCell>
                    <TableCell>Data Constituição</TableCell>
                    <TableCell align="right">Valor ISSQN</TableCell>
                    <TableCell>Tipo de Crédito</TableCell>
                    <TableCell align="center">Simples Nacional</TableCell>
                    <TableCell align="right">Alíquota</TableCell>
                    <TableCell align="right">Valor Faturado</TableCell>
                    <TableCell align="right">Valor Dedução</TableCell>
                    <TableCell align="right">Base de Cálculo</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {props.creditos.map((credito: any, index: number) => (
                    <TableRow sx={{ borderTop: '1px solid rgba(224, 224, 224, 1)' }} className={index % 2 === 0 ? 'td-gray' : ''} key={index} hover>
                      <TableCell sx={{ border: 'none' }}>{credito.numeroCredito}</TableCell>
                      <TableCell sx={{ border: 'none' }}>{credito.numeroNfse}</TableCell>
                      <TableCell sx={{ border: 'none' }}>{useDate(credito.dataConstituicao)}</TableCell>
                      <TableCell sx={{ border: 'none' }} className='currency-cell' align="right">{useCurrency(credito.valorIssqn)}</TableCell>
                      <TableCell sx={{ border: 'none' }}>{credito.tipoCredito}</TableCell>
                      <TableCell sx={{ border: 'none' }} align="center">
                        {credito.simplesNacional ? (
                          <CheckCircle color="success" />
                        ) : (
                          <Cancel color="error" />
                        )}
                      </TableCell>
                      <TableCell sx={{ border: 'none' }} className='percentage-cell' align="right">{usePercentage(credito.aliquota)}</TableCell>
                      <TableCell sx={{ border: 'none' }} className='currency-cell' align="right">{useCurrency(credito.valorFaturado)}</TableCell>
                      <TableCell sx={{ border: 'none' }} className='currency-cell' align="right">{useCurrency(credito.valorDeducao)}</TableCell>
                      <TableCell sx={{ border: 'none' }} className='currency-cell' align="right">{useCurrency(credito.baseCalculo)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          <Box sx={{ display: 'flex', marginRight: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              color="success"
              onClick={onBack}
              size="large"
            >
              Voltar
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};