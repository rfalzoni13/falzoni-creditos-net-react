import moment from "moment";

export const useDate = (date: Date): string => {
  return moment(date).format('DD/MM/YYYY');
};
