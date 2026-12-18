type Props = {
  params: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function POST(req: Request, props: Props) {
  const apiKey = req.headers.get('x-api-key');
  if (apiKey !== process.env.CLIENT_MOD_API_KEY) {
    return Response.json({}, { status: 401 });
  }
  try {
    const params = await props.params;
    const body = await req.json().catch(() => ({}));
    const res = await fetch(
      `${process.env.API_URL}/mod/towns/${params.nick}/chunks`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.SERVER_MOD_API_KEY!,
        },
        body: JSON.stringify(body),
      },
    );
    const data = await res.json().catch(() => ({}));
    return Response.json(data, { status: res.status });
  } catch (error) {
    return Response.json({}, { status: 500 });
  }
}

export async function DELETE(req: Request, props: Props) {
  const apiKey = req.headers.get('x-api-key');
  if (apiKey !== process.env.CLIENT_MOD_API_KEY) {
    return Response.json({}, { status: 401 });
  }
  try {
    const params = await props.params;
    const body = await req.json().catch(() => ({}));
    const res = await fetch(
      `${process.env.API_URL}/mod/towns/${params.nick}/chunks`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.SERVER_MOD_API_KEY!,
        },
        body: JSON.stringify(body),
      },
    );
    const data = await res.json().catch(() => ({}));
    return Response.json(data, { status: res.status });
  } catch (error) {
    return Response.json({}, { status: 500 });
  }
}
