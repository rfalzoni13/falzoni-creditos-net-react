import React, { useState } from "react";
import {
Card,
CardHeader,
CardContent,
Typography,
FormControl,
InputLabel,
Select,
MenuItem,
TextField,
Button,
Box,
FormHelperText,
} from "@mui/material";
import "./SearchForm.css";

const searchOptions = [
{ value: "nfse", viewValue: "Número de NFSe" },
{ value: "credito", viewValue: "Número do Crédito" },
];

interface SearchFormProps {
    onSearch?: (searchType: string, searchValue: string) => void;
    loading?: boolean;
}

export default function SearchForm({ onSearch, loading }: SearchFormProps) {
const [searchType, setSearchType] = useState("");
const [searchValue, setSearchValue] = useState("");
const [touched, setTouched] = useState({ searchType: false, searchValue: false });

const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchType && searchValue && onSearch) {
        onSearch(searchType, searchValue);
    }
};

const handleReset = () => {
    setSearchType("");
    setSearchValue("");
    setTouched({ searchType: false, searchValue: false });
};

const isSearchTypeError = touched.searchType && !searchType;
const isSearchValueError = touched.searchValue && !searchValue;

return (
    <Box className="search-container">
        <Card className="search-card">
            <CardHeader
                className="search-header"
                title={
                    <Typography variant="h5" className="search-title">
                        Pesquisa de Créditos
                    </Typography>
                }
                subheader={
                    <Typography variant="subtitle1" className="search-subtitle">
                        Busque por número de NFSe ou número do crédito
                    </Typography>
                }
            />
            <CardContent className="search-content">
                <Box className="search-form-container">
                    <form
                        onSubmit={handleSubmit}
                        autoComplete="off"
                    >
                        <FormControl
                            fullWidth
                            margin="normal"
                            variant="outlined"
                            error={isSearchTypeError}
                            className="search-form-control"
                        >
                            <InputLabel id="search-type-label">Tipo de Busca</InputLabel>
                            <Select
                                labelId="search-type-label"
                                value={searchType}
                                label="Tipo de Busca"
                                required
                                onChange={(e) => setSearchType(e.target.value)}
                                onBlur={() => setTouched((t) => ({ ...t, searchType: true }))}
                                className="search-select"
                            >
                                {searchOptions.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.viewValue}
                                    </MenuItem>
                                ))}
                            </Select>
                            {isSearchTypeError && (
                                <FormHelperText>Tipo de busca é obrigatório</FormHelperText>
                            )}
                        </FormControl>

                        <FormControl
                            fullWidth
                            margin="normal"
                            variant="outlined"
                            error={isSearchValueError}
                            className="search-form-control"
                        >
                            <TextField
                                label="Valor da Busca"
                                placeholder="Digite o número..."
                                value={searchValue}
                                required
                                onChange={(e) => setSearchValue(e.target.value)}
                                onBlur={() => setTouched((t) => ({ ...t, searchValue: true }))}
                                error={isSearchValueError}
                                helperText={
                                    isSearchValueError ? "Valor da busca é obrigatório" : ""
                                }
                                className="search-input"
                            />
                        </FormControl>

                        <Box className="search-buttons">
                            <Button
                                variant="contained"
                                color="primary"
                                type="submit"
                                loading={loading}
                                disabled={!searchType || !searchValue}
                                className="search-button"
                            >
                                Pesquisar
                            </Button>
                            <Button 
                                variant="outlined" 
                                type="button" 
                                onClick={handleReset}
                                className="clear-button"
                            >
                                Limpar
                            </Button>
                        </Box>
                    </form>
                </Box>
            </CardContent>
        </Card>
    </Box>
);
}