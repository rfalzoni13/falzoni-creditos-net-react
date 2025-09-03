#!/bin/bash

DBSTATUS=1
ERRCODE=1

while [[ "$DBSTATUS" -ne 0 ]] || [[ "$ERRCODE" -ne 0 ]]; do
	DBSTATUS=$(/opt/mssql-tools18/bin/sqlcmd -h -1 -t 1 -U sa -P $SA_PASSWORD -C -Q "SET NOCOUNT ON; Select SUM(state) from sys.databases" | tr -d ' ')
	ERRCODE=$?
	
	# Se DBSTATUS estiver vazio ou nulo, mantenha como 1
	if [ -z "$DBSTATUS" ]; then
		DBSTATUS=1
	fi

	# Se ERRCODE estiver vazio ou nulo, mantenha como 1
	if [ -z "$ERRCODE" ]; then
		ERRCODE=1
	fi

	if [[ $DBSTATUS -ne 0 ]] || [[ $ERRCODE -ne 0 ]]; then
		echo "SQL Server took more than 60 seconds to start up or one or more databases are not in an ONLINE state"
	fi

	sleep 1
done

if [[ $DBSTATUS -eq 0 ]] && [[ $DBSTATUS -eq 0 ]]; then
	# Run the setup script to create the DB and the schema in the DB
	/opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P $SA_PASSWORD -C -d master -i setup.sql
fi
