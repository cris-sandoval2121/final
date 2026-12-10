
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '20s',
};

export default function () {
  const token = __ENV.TOKEN;

  const response = http.get(
    'http://localhost:3110/publicaciones?pagina=1',
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  check(response, {
    'Status 200': (r) => r.status === 200,
  });

  sleep(1);
}
