export function dateToString(str) {
    if(str.$d) str = str.$d;
    if (str === null || str === undefined)
        return "Sin fecha/Fecha invalida";
    const dt = typeof str === 'string' ? new Date(str) : str;
    const year  = dt.getFullYear();
    const month = (dt.getMonth() + 1).toString().padStart(2, "0");
    const day   = dt.getDate().toString().padStart(2, "0");
    const date = `${day}/${month}/${year}`;
    return date;
}

export function isPaymentOk(lastPaymentDate) {
  var currentMonth = new Date().getMonth() + 1;
    
  var dateMonth = new Date(lastPaymentDate).getMonth() + 1;
  if (dateMonth === currentMonth) {
      return true;
  } else {
      return false;
  }
}

export const messageTypes = [
  {
    label: 'Alerta',
    value: 'bg-red-400'
  },
  {
    label: 'Aviso',
    value: 'bg-orange-400'
  },
  {
    label: 'Información',
    value: 'bg-blue-400'
  }
]

export function sameMonth(date) {
  // Get the current date
  var currentDate = new Date();
  
  // Get the month of the current date
  var currentMonth = currentDate.getMonth();
  
  // Get the month of the provided date
  var dateMonth = date.getMonth();
  
  // Compare the months
  if (currentMonth === dateMonth) {
    return true;
  } else {
    return false;
  }
}

export const tableCustomStyles = {
    headRow: {
      style: {
        color:'white',
        backgroundColor: 'rgba(80,184,239,0.8)'
      },
    },
    rows: {
      style: {
        maxHeight: '120px',
        color: "grey",
        backgroundColor: "white"
      },
      stripedStyle: {
        color: "grey",
        backgroundColor: "white"
      }
    },
    cells: {
      style: {
        '&:not(:last-of-type)': {
          borderRightStyle: 'solid',
          borderRightWidth: '1px',
          borderRightColor: 'rgba(0,0,0,.12)',
        },
      },
    },
    pagination: {
      style: {
        color:'white',
        backgroundColor: 'rgba(80,184,239,0.8)'
      },
      pageButtonsStyle: {
        borderRadius: '50%',
        height: '40px',
        width: '40px',
        padding: '8px',
        margin: 'px',
        cursor: 'pointer',
        transition: '0.4s',
        color: 'white !important',
        fill: 'white !important',
        backgroundColor: 'transparent',
        '&:disabled': {
          cursor: 'unset',
          color: 'grey',
          fill: 'grey',
        },
        '&:hover:not(:disabled)': {
          backgroundColor: 'white',
          color: 'grey',
          fill: 'grey',
        },
        '&:focus': {
          outline: 'none',
          backgroundColor: 'white',
        },
      },
    },
}
