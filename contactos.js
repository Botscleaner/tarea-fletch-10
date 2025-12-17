
const apiUrl = 'https://reqres.in/api/users';


const apiKey = 'reqres_a4922652a20f49ef9898e028b0f68055'; 


         async function fetchAndDisplayUsers() {
    const userListContainer = document.getElementById('user-list');

    try {
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                
                "x-api-key": apiKey, 
                "Content-Type": "application/json"
            }
        });

              if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

           const data = await response.json();
        const users = data.data;

        
        userListContainer.innerHTML = '';

        
               users.forEach(user => {
            
                 const userCardHTML = `
                <div class="col-12 col-sm-6 col-md-4 mb-4 d-flex">
                    <div class="card shadow-sm custom-card-border w-100">
                        <img src="${user.avatar}" class="card-img-top" alt="Avatar de ${user.first_name}">
                        
                        <div class="card-body">
                            <h5 class="card-title text-primary">${user.first_name} ${user.last_name}</h5>
                            
                            <p class="card-text text-muted">
                                <small>Email:</small> ${user.email}
                            </p>
                        </div>
                    </div>
                </div>
            `;
            
           
            userListContainer.innerHTML += userCardHTML;
        });

    } catch (error) {
        console.error('Ha ocurrido un error al obtener los usuarios:', error);
        userListContainer.innerHTML = `
            <div class="alert alert-danger" role="alert">
                <strong>Error al cargar los datos:</strong> ${error.message}
                <br>Asegúrate de que la API Key **${apiKey}** está configurada correctamente en el archivo **contactos.js**.
            </div>
        `;
    }
}


fetchAndDisplayUsers();